---
title: "Volver a Angular en 2026: de NgModules y *ngIf a signals, inject() y Angular 22"
description: "Una guía con ejemplos de antes y después para quien usó Angular hace unos años y quiere ponerse al día: standalone, control flow, inject(), signals, zoneless, OnPush por defecto, httpResource y Signal Forms."
date: 2026-12-24
tag: Angular
readingTime: 20 min
---

## Para quién es esto

Si tu último proyecto en Angular tenía un `AppModule` gigante, `*ngIf` con `<ng-template #loading>`, servicios inyectados por constructor y un `BehaviorSubject` para cada pedazo de estado, este artículo es para vos.

Angular cambió mucho entre la versión 14 y la 22, pero lo hizo de a poco y sin romper todo: casi todo lo que sabías sigue funcionando. Lo que cambió es **la forma recomendada** de escribir cada cosa. Y cuando abrís un proyecto nuevo con `ng new`, lo que ves se parece poco a lo que recordás.

La idea es recorrer cada cambio con un ejemplo de **antes** y uno de **ahora**, explicar por qué existe, y cerrar con un plan para migrar un proyecto viejo. Al momento de escribir esto la versión estable es **Angular 22.3**.

## La línea de tiempo en un minuto

No hace falta memorizarla, pero ayuda a entender por qué hay "capas" en la documentación y en Stack Overflow.

| Versión | Fecha | Lo importante |
| -- | -- | -- |
| 14 | jun 2022 | Componentes standalone (en preview) y `inject()` usable en componentes |
| 15 | nov 2022 | Standalone estable, guards e interceptores funcionales |
| 16 | may 2023 | Signals en preview, `takeUntilDestroyed`, inputs requeridos |
| 17 | nov 2023 | Control flow (`@if`, `@for`, `@switch`), `@defer`, builder con esbuild, angular.dev |
| 17.1 a 17.3 | 2024 | `input()`, `model()`, `viewChild()`, `output()` |
| 18 | may 2024 | Zoneless experimental, `@let` (18.1) |
| 19 | nov 2024 | `standalone: true` pasa a ser el valor por defecto, `linkedSignal`, `resource` |
| 20 | may 2025 | Signals estables, `*ngIf`/`*ngFor` deprecados, nueva guía de estilo |
| 21 | nov 2025 | Zoneless por defecto, Vitest por defecto, Signal Forms experimental |
| 22 | jun 2026 | `OnPush` por defecto, Signal Forms estable, `@Service`, `injectAsync`, `fetch` por defecto |

Si tuviera que resumirlo en una frase: **Angular pasó de módulos + decoradores + RxJS para todo, a funciones + signals, con RxJS para lo que de verdad es un stream.**

## El mapa rápido: antes y ahora

Antes de entrar en detalle, esta tabla te sirve de índice. Cada fila tiene su sección más abajo.

| Antes | Ahora |
| -- | -- |
| `@NgModule` con `declarations` | Componentes standalone con `imports` |
| `platformBrowserDynamic().bootstrapModule(AppModule)` | `bootstrapApplication(App, appConfig)` |
| `*ngIf`, `*ngFor`, `[ngSwitch]` | `@if`, `@for`, `@switch` |
| `<ng-container *ngIf="x$ \| async as x">` | `@let x = data();` o signals |
| `constructor(private http: HttpClient)` | `private http = inject(HttpClient)` |
| `@Injectable({ providedIn: 'root' })` | `@Service()` |
| `BehaviorSubject` para estado | `signal()`, `computed()`, `linkedSignal()` |
| `@Input()`, `@Output() x = new EventEmitter()` | `input()`, `output()`, `model()` |
| `@ViewChild`, `@ContentChildren` | `viewChild()`, `contentChildren()` |
| `ngOnDestroy` + `Subject` para desuscribirse | `DestroyRef`, `takeUntilDestroyed()` |
| Zone.js y `ChangeDetectionStrategy.Default` | Zoneless y `OnPush` por defecto |
| `HttpClientModule` | `provideHttpClient()` |
| `subscribe()` en `ngOnInit` para traer datos | `httpResource()`, `resource()`, `rxResource()` |
| `FormGroup`, `FormControl`, `formControlName` | Signal Forms: `form()` y `[formField]` |
| Guards e interceptores como clases | Funciones (`CanActivateFn`, `HttpInterceptorFn`) |
| `@HostListener`, `@HostBinding` | La propiedad `host` del componente |
| `[ngClass]`, `[ngStyle]` | `[class]`, `[style]` |
| Karma + Jasmine | Vitest |
| `user.component.ts` | `user.ts` |

## 1. Adiós a los NgModules: componentes standalone

Este es el cambio más grande en la forma de organizar una app. Antes, cada componente tenía que estar declarado en un módulo, y el módulo decidía qué podía usar ese componente. Ahora **cada componente declara lo que usa** en su propio `imports`.

### Antes

<div class="code-title">app.module.ts</div>

```typescript
@NgModule({
  declarations: [AppComponent, UserListComponent, UserCardComponent],
  imports: [BrowserModule, HttpClientModule, ReactiveFormsModule, AppRoutingModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

<div class="code-title">main.ts</div>

```typescript
platformBrowserDynamic().bootstrapModule(AppModule);
```

### Ahora

<div class="code-title">main.ts</div>

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig);
```

<div class="code-title">app.config.ts</div>

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
```

<div class="code-title">user-list.ts</div>

```typescript
@Component({
  selector: 'app-user-list',
  imports: [UserCard, RouterLink],
  template: `...`,
})
export class UserList {}
```

Tres detalles que sorprenden al volver:

- **Ya no se escribe `standalone: true`.** Desde Angular 19 es el valor por defecto. Si ves `standalone: true` en un ejemplo, es de la época de transición.
- **Los `provideX()` reemplazan a los `XModule.forRoot()`.** `provideRouter`, `provideHttpClient`, `provideAnimations`... Es el mismo patrón para todo.
- **Los NgModules no desaparecieron.** Siguen existiendo y funcionando, y vas a convivir con ellos en librerías viejas. Pero en código nuevo no hacen falta.

## 2. El nuevo control flow: `@if`, `@for` y `@switch`

Las directivas estructurales con asterisco fueron reemplazadas por bloques que entiende el compilador. No hay que importar nada, se leen mejor y son más rápidas. `*ngIf`, `*ngFor` y `ngSwitch` están deprecadas desde Angular 20.

### `*ngIf` → `@if`

Antes:

```html
<div *ngIf="user; else loading">
  Hola, {{ user.name }}
</div>
<ng-template #loading>
  <app-spinner></app-spinner>
</ng-template>
```

Ahora:

```html
@if (user(); as u) {
  <div>Hola, {{ u.name }}</div>
} @else if (error()) {
  <p>No pudimos cargar el usuario.</p>
} @else {
  <app-spinner />
}
```

Fijate dos cosas: existe `@else if` (antes había que anidar), y los componentes pueden cerrarse solos con `<app-spinner />`.

### `*ngFor` → `@for`

Antes:

```html
<li *ngFor="let user of users; trackBy: trackById; let i = index">
  {{ i + 1 }}. {{ user.name }}
</li>
<li *ngIf="users.length === 0">No hay usuarios</li>
```

```typescript
trackById(index: number, user: User) {
  return user.id;
}
```

Ahora:

```html
@for (user of users(); track user.id; let i = $index) {
  <li>{{ i + 1 }}. {{ user.name }}</li>
} @empty {
  <li>No hay usuarios</li>
}
```

El `track` ahora es **obligatorio** y se escribe en línea, sin función aparte. Si los elementos no tienen un id, podés usar `track $index`. Además tenés `$first`, `$last`, `$even`, `$odd` y `$count`, y el bloque `@empty` para la lista vacía.

### `[ngSwitch]` → `@switch`

Antes:

```html
<div [ngSwitch]="role">
  <app-admin *ngSwitchCase="'admin'"></app-admin>
  <app-editor *ngSwitchCase="'editor'"></app-editor>
  <app-viewer *ngSwitchDefault></app-viewer>
</div>
```

Ahora:

```html
@switch (role) {
  @case ('admin') {
    <app-admin />
  }
  @case ('reviewer')
  @case ('editor') {
    <app-editor />
  }
  @default {
    <app-viewer />
  }
}
```

Desde Angular 21 podés poner varios `@case` seguidos para un mismo bloque, como `reviewer` y `editor` arriba. Y si `role` es un tipo unión, podés cerrar con `@default never;` para que el compilador te avise cuando aparezca un valor nuevo que no estás manejando.

### `@let`: variables en el template

Antes, para no repetir un `async` se usaba el truco de `*ngIf="data$ | async as data"`, que además escondía el bloque cuando el valor era `0` o `''`. Ahora hay variables de verdad:

```html
@let u = user();
@let total = u.items.length;

<h2>{{ u.name }}</h2>
<p>Tiene {{ total }} productos</p>
```

### `@defer`: carga diferida en el template

Esto no existía en ninguna forma parecida. Con `@defer` le decís a Angular que el contenido se cargue (código incluido) recién cuando haga falta:

```html
@defer (on viewport) {
  <app-comments [postId]="postId()" />
} @placeholder {
  <p>Los comentarios aparecen al bajar.</p>
} @loading (minimum 300ms) {
  <app-spinner />
}
```

Angular separa `app-comments` en su propio archivo JavaScript y lo descarga cuando el bloque entra en pantalla. Hay otros disparadores: `on idle`, `on interaction`, `on hover`, `on timer(2s)` o `when condicion()`.

## 3. Inyección de dependencias: `inject()`, `@Service` e `injectAsync`

### `constructor(...)` → `inject()`

Antes:

```typescript
@Component({ ... })
export class UserList {
  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(API_URL) private apiUrl: string,
  ) {}
}
```

Ahora:

```typescript
@Component({ ... })
export class UserList {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = inject(API_URL);
}
```

Parece solo azúcar, pero tiene ventajas reales: no repetís parámetros al heredar de una clase, el tipo del token se infiere solo (adiós `@Inject`), y sobre todo **podés usar `inject()` dentro de funciones**. Eso es lo que hizo posibles los guards, resolvers e interceptores funcionales que vemos más adelante.

La única regla: `inject()` se llama en un "contexto de inyección", o sea al inicializar un campo, en el constructor o dentro de una función que Angular ejecuta en ese contexto (un guard, un interceptor, una factory).

### `@Injectable({ providedIn: 'root' })` → `@Service()`

Angular 22 agregó un decorador más corto para el caso más común: un servicio singleton disponible en toda la app.

Antes:

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
}
```

Ahora:

```typescript
import { Service } from '@angular/core';

@Service()
export class CartService {
  private http = inject(HttpClient);
}
```

`@Service()` se provee solo en la raíz. Si no querés eso (por ejemplo, porque lo vas a proveer en un componente), usás `@Service({ autoProvided: false })`. `@Injectable` sigue existiendo y sigue siendo válido, y hay una migración automática: `ng generate @angular/core:service`.

### Servicios que se cargan cuando hacen falta: `injectAsync`

Otro agregado de Angular 22. Si tenés un servicio pesado que se usa poco, como uno que exporta a PDF con una librería grande, ahora podés cargarlo de forma diferida:

```typescript
import { injectAsync } from '@angular/core';

@Component({ ... })
export class Report {
  private loadPdfExport = injectAsync(() =>
    import('./pdf-export').then((m) => m.PdfExport),
  );

  async download() {
    const pdf = await this.loadPdfExport();
    pdf.export(this.data());
  }
}
```

El código de `PdfExport` no está en el bundle inicial: se descarga la primera vez que alguien toca "descargar".

## 4. Signals: el corazón del Angular nuevo

Si hay un concepto que tenés que entender para sentirte cómodo, es este. Un **signal** es un valor que avisa cuando cambia. Angular sabe exactamente qué partes del template leen cada signal y actualiza solo esas.

### Estado con `BehaviorSubject` → `signal()` y `computed()`

Antes:

```typescript
export class Cart {
  private items$ = new BehaviorSubject<Item[]>([]);
  total$ = this.items$.pipe(
    map((items) => items.reduce((sum, i) => sum + i.price * i.qty, 0)),
  );

  add(item: Item) {
    this.items$.next([...this.items$.value, item]);
  }
}
```

```html
<p>Total: {{ total$ | async | currency }}</p>
```

Ahora:

```typescript
export class Cart {
  items = signal<Item[]>([]);
  total = computed(() =>
    this.items().reduce((sum, i) => sum + i.price * i.qty, 0),
  );

  add(item: Item) {
    this.items.update((items) => [...items, item]);
  }
}
```

```html
<p>Total: {{ total() | currency }}</p>
```

Lo que tenés que saber:

- **Leer** un signal es llamarlo como función: `items()`.
- **Escribir** es `set(valor)` o `update(anterior => nuevo)`.
- `computed()` es un valor derivado: se recalcula solo cuando cambia algo de lo que lee, y queda en caché mientras tanto. No hay que declarar dependencias.
- No hay `subscribe` ni `async`, así que no hay que desuscribirse de nada.

### `effect()`: efectos secundarios

Cuando querés **hacer algo** (no calcular un valor) cada vez que cambia un signal, usás `effect()`:

```typescript
constructor() {
  effect(() => {
    localStorage.setItem('cart', JSON.stringify(this.items()));
  });
}
```

Un consejo que te ahorra dolores: si te encontrás usando `effect()` para copiar un signal en otro, casi siempre lo que querías era un `computed()` o un `linkedSignal()`.

### `linkedSignal()`: un valor derivado que se puede editar

A veces necesitás algo que se calcula a partir de otro valor, pero que el usuario también puede cambiar. El ejemplo típico: la opción seleccionada de una lista, que tiene que volver a la primera cuando la lista cambia.

```typescript
options = input.required<string[]>();
selected = linkedSignal(() => this.options()[0]);

choose(option: string) {
  this.selected.set(option);
}
```

Si llegan opciones nuevas, `selected` se recalcula. Mientras tanto, el usuario la puede cambiar con `set()`.

### ¿Y RxJS?

RxJS **no** se fue. Sigue siendo la mejor herramienta para streams de eventos: búsquedas con `debounceTime`, websockets, cancelación con `switchMap`. Lo que cambió es que ya no lo usás para guardar estado simple. Para pasar de un mundo al otro está `@angular/core/rxjs-interop`:

```typescript
import { toSignal, toObservable } from '@angular/core/rxjs-interop';

// Observable → signal (se desuscribe solo cuando se destruye el componente)
user = toSignal(this.userService.user$, { initialValue: null });

// signal → Observable
query$ = toObservable(this.query);
```

### Desuscribirse: `ngOnDestroy` → `takeUntilDestroyed()`

Antes:

```typescript
private destroy$ = new Subject<void>();

ngOnInit() {
  this.socket.messages$.pipe(takeUntil(this.destroy$)).subscribe(...);
}

ngOnDestroy() {
  this.destroy$.next();
  this.destroy$.complete();
}
```

Ahora:

```typescript
constructor() {
  this.socket.messages$.pipe(takeUntilDestroyed()).subscribe(...);
}
```

Si lo necesitás fuera del constructor, inyectás `DestroyRef` y se lo pasás: `takeUntilDestroyed(this.destroyRef)`.

## 5. Inputs, outputs y queries como funciones

Todos los decoradores de los componentes tienen ahora una versión en forma de función que devuelve un signal.

### `@Input()` → `input()`

Antes:

```typescript
@Input() user!: User;
@Input() size: 'sm' | 'lg' = 'sm';

ngOnChanges(changes: SimpleChanges) {
  if (changes['user']) {
    this.initials = this.user.name.split(' ').map((p) => p[0]).join('');
  }
}
```

Ahora:

```typescript
user = input.required<User>();
size = input<'sm' | 'lg'>('sm');

initials = computed(() =>
  this.user().name.split(' ').map((p) => p[0]).join(''),
);
```

El `!` desaparece porque `input.required` le avisa al compilador que el valor siempre va a estar. Y la mayoría de los `ngOnChanges` se reemplazan por un `computed()`. En el template se lee igual que cualquier signal: `{{ user().name }}`.

### `@Output()` → `output()`

Antes:

```typescript
@Output() deleted = new EventEmitter<number>();

remove() {
  this.deleted.emit(this.user.id);
}
```

Ahora:

```typescript
deleted = output<number>();

remove() {
  this.deleted.emit(this.user().id);
}
```

El uso desde el padre no cambia: `<app-user-card (deleted)="onDeleted($event)" />`.

### Two-way binding: `model()`

Antes, para que `[(value)]` funcionara había que escribir un `@Input() value` y un `@Output() valueChange` a mano. Ahora es una línea:

```typescript
@Component({
  selector: 'app-counter',
  template: `<button (click)="value.update(v => v + 1)">{{ value() }}</button>`,
})
export class Counter {
  value = model(0);
}
```

```html
<app-counter [(value)]="quantity" />
```

### `@ViewChild` → `viewChild()`

Antes:

```typescript
@ViewChild('search') search!: ElementRef<HTMLInputElement>;

ngAfterViewInit() {
  this.search.nativeElement.focus();
}
```

Ahora:

```typescript
search = viewChild.required<ElementRef<HTMLInputElement>>('search');

constructor() {
  afterNextRender(() => this.search().nativeElement.focus());
}
```

Lo mismo existe para `viewChildren()`, `contentChild()` y `contentChildren()`. Como son signals, se pueden usar dentro de un `computed()`.

### `@HostListener` / `@HostBinding` → `host`

Antes:

```typescript
@HostBinding('class.active') isActive = false;
@HostListener('click') toggle() { this.isActive = !this.isActive; }
```

Ahora:

```typescript
@Component({
  selector: 'app-chip',
  host: {
    '[class.active]': 'active()',
    '(click)': 'active.set(!active())',
  },
  template: `<ng-content />`,
})
export class Chip {
  active = signal(false);
}
```

## 6. Detección de cambios: chau Zone.js, hola OnPush

Esta es la parte más invisible pero más profunda.

Antes, Angular usaba **Zone.js**, una librería que "parcheaba" `setTimeout`, los eventos del DOM, las promesas y el XHR para enterarse de que *algo* había pasado. Entonces revisaba **todo** el árbol de componentes por las dudas. Funcionaba como magia, pero era lento en apps grandes y difícil de depurar.

Ahora Angular sabe qué cambió porque los signals se lo dicen. Por eso:

- **Desde Angular 21, las apps nuevas son zoneless**: no incluyen Zone.js. Angular actualiza la vista cuando cambia un signal que el template lee, cuando ocurre un evento del template, o cuando se llama a `markForCheck()` (lo que hace, por ejemplo, el pipe `async`).
- **Desde Angular 22, `OnPush` es el valor por defecto** de `changeDetection`. Un componente solo se revisa si cambió un input, si hubo un evento adentro o si cambió un signal que lee.

¿Qué significa esto en la práctica? Que este código, que antes "andaba solo", ahora no actualiza la pantalla:

```typescript
// ❌ Con zoneless + OnPush la vista no se entera
export class Clock {
  now = new Date();

  constructor() {
    setInterval(() => (this.now = new Date()), 1000);
  }
}
```

La solución es la natural en el Angular nuevo, usar un signal:

```typescript
// ✅
export class Clock {
  now = signal(new Date());

  constructor() {
    const id = setInterval(() => this.now.set(new Date()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(id));
  }
}
```

Si tenés un componente viejo que depende del comportamiento anterior, podés pedirlo explícitamente con `changeDetection: ChangeDetectionStrategy.Eager` (el nuevo nombre de `Default`). Al actualizar a 22 con `ng update`, una migración lo agrega donde hace falta, así que tu app no se rompe al subir de versión.

## 7. Traer datos: de `subscribe` en `ngOnInit` a `httpResource`

### `HttpClientModule` → `provideHttpClient()`

Ya lo vimos en `app.config.ts`. Un dato de Angular 22: `HttpClient` usa **`fetch`** por defecto, así que `withFetch()` quedó deprecado y se puede borrar. Si necesitás el progreso de subida de archivos, que `fetch` no da, usás `provideHttpClient(withXhr())`.

### Interceptores: clase → función

Antes:

```typescript
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler) {
    const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${this.auth.token}` } });
    return next.handle(authReq);
  }
}
```

Ahora:

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
```

### Cargar datos: `httpResource()`

Este es el patrón que más código te va a ahorrar. Antes, cargar un usuario según el id de la ruta, con su estado de carga y error, era algo así:

```typescript
export class UserDetail implements OnInit, OnDestroy {
  user?: User;
  loading = false;
  error = false;
  private sub?: Subscription;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    this.sub = this.route.paramMap
      .pipe(
        tap(() => (this.loading = true)),
        switchMap((p) => this.http.get<User>(`/api/users/${p.get('id')}`)),
      )
      .subscribe({
        next: (u) => { this.user = u; this.loading = false; },
        error: () => { this.error = true; this.loading = false; },
      });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
```

Ahora:

```typescript
export class UserDetail {
  id = input.required<string>(); // viene de la ruta, gracias a withComponentInputBinding()

  user = httpResource<User>(() => `/api/users/${this.id()}`);
}
```

```html
@if (user.isLoading()) {
  <app-spinner />
} @else if (user.error()) {
  <p>No pudimos cargar el usuario.</p>
} @else if (user.hasValue()) {
  <h2>{{ user.value().name }}</h2>
}
```

Cuando cambia `id()`, `httpResource` cancela el pedido anterior y hace uno nuevo. Te da `value()`, `isLoading()`, `error()`, `status()` y `reload()`, todos como signals.

Hay dos hermanos para otros casos:

- `resource({ params, loader })` cuando la carga es una función que devuelve una promesa (por ejemplo, un SDK que no usa `HttpClient`).
- `rxResource({ params, stream })` cuando ya tenés un servicio que devuelve un Observable.

### Bonus: búsqueda con debounce sin RxJS

Angular 22 trae `debounced()`, que combinado con `httpResource` resuelve el clásico buscador:

```typescript
query = signal('');
debouncedQuery = debounced(() => this.query(), 300);

results = httpResource<Product[]>(() => {
  const q = this.debouncedQuery.value();
  return q ? `/api/products?q=${encodeURIComponent(q)}` : undefined;
});
```

Si la función devuelve `undefined`, no se hace el pedido.

## 8. Formularios: de Reactive Forms a Signal Forms

Los Reactive Forms siguen funcionando y no están deprecados. Pero Angular 22 sacó de experimental **Signal Forms**, una forma nueva de escribir formularios donde el modelo es un signal y las validaciones se declaran en un esquema.

Antes:

```typescript
export class Login {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.auth.login(this.form.getRawValue());
  }
}
```

```html
<form [formGroup]="form" (ngSubmit)="submit()">
  <input formControlName="email" type="email" />
  <span *ngIf="form.controls.email.touched && form.controls.email.invalid">
    Email inválido
  </span>
  <input formControlName="password" type="password" />
  <button type="submit">Entrar</button>
</form>
```

Ahora:

```typescript
import { form, FormField, FormRoot, required, email, minLength } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [FormRoot, FormField],
  templateUrl: './login.html',
})
export class Login {
  private auth = inject(AuthService);

  model = signal({ email: '', password: '' });

  loginForm = form(
    this.model,
    (f) => {
      required(f.email, { message: 'El email es obligatorio' });
      email(f.email, { message: 'Email inválido' });
      required(f.password);
      minLength(f.password, 8, { message: 'Mínimo 8 caracteres' });
    },
    {
      submission: {
        action: async () => this.auth.login(this.model()),
      },
    },
  );
}
```

```html
<form [formRoot]="loginForm">
  <input type="email" [formField]="loginForm.email" />
  @if (loginForm.email().touched() && loginForm.email().invalid()) {
    @for (error of loginForm.email().errors(); track error) {
      <span>{{ error.message }}</span>
    }
  }

  <input type="password" [formField]="loginForm.password" />
  <button type="submit">Entrar</button>
</form>
```

Las ideas clave:

- El **modelo es un signal normal**. Lo que escribe el usuario termina en `model()`, y si hacés `model.set(...)` el formulario se actualiza. No hay `patchValue` ni `getRawValue`.
- Cada campo es una función que devuelve su estado: `loginForm.email().value()`, `.valid()`, `.errors()`, `.touched()`, `.dirty()`.
- `[formRoot]` en el `<form>` se encarga del submit: marca todo como tocado, y si el formulario es válido llama a tu `action`.
- Las reglas son funciones: además de las de validación tenés `disabled()`, `hidden()` y `readonly()`, que pueden depender de otros campos.

Si tenés una app grande con Reactive Forms, no hace falta migrar todo. Existe `SignalFormControl` para mezclar ambos mundos, y podés ir pasando formulario por formulario.

## 9. Router: todo funcional

### Lazy loading de un componente

Antes había que crear un módulo solo para poder cargar una sección de forma diferida:

```typescript
{ path: 'admin', loadChildren: () => import('./admin/admin.module').then((m) => m.AdminModule) }
```

Ahora cargás el componente directamente, o un archivo de rutas:

```typescript
export const routes: Routes = [
  { path: 'users/:id', loadComponent: () => import('./user-detail').then((m) => m.UserDetail) },
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
];
```

### Guards: clase → función

Antes:

```typescript
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate() {
    return this.auth.isLoggedIn() ? true : this.router.parseUrl('/login');
  }
}
```

Ahora:

```typescript
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? true : inject(Router).parseUrl('/login');
};
```

```typescript
{ path: 'admin', canActivate: [authGuard], loadComponent: () => import('./admin') }
```

### Parámetros de ruta como inputs

Con `provideRouter(routes, withComponentInputBinding())`, los parámetros de la ruta, los query params y los datos de los resolvers llegan como inputs del componente. Es lo que usamos en el ejemplo de `httpResource`: `id = input.required<string>()`. No más `ActivatedRoute` + `paramMap` + `subscribe` para lo básico.

Un cambio de Angular 22 que conviene conocer: `paramsInheritanceStrategy` ahora es `'always'` por defecto, así que una ruta hija hereda los parámetros de todas sus rutas padre. Si tu app dependía del comportamiento viejo, configurá `'emptyOnly'`.

## 10. Templates más parecidos a TypeScript

Las expresiones del template fueron ganando sintaxis en cada versión. Algunas cosas que hoy podés escribir y antes no:

```html
<!-- Template literals -->
<img [alt]="`Foto de ${user().name}`" />

<!-- Spread en arrays y objetos (21.1) -->
<app-chart [series]="[...base(), ...extra()]" />

<!-- Arrow functions (21.2) -->
<p>Activos: {{ users().filter((u) => u.active).length }}</p>

<!-- instanceof (21.2), con la clase expuesta en el componente -->
@if (error() instanceof HttpErrorResponse) { ... }

<!-- Clases y estilos sin ngClass ni ngStyle -->
<div [class]="{ active: isActive(), disabled: isDisabled() }"
     [style.width.px]="width()"></div>
```

`[ngClass]` y `[ngStyle]` siguen funcionando, pero `[class]` y `[style]` hacen lo mismo sin importar nada. Hay migraciones automáticas para ambos.

## 11. Herramientas: build, tests y nombres de archivos

- **Build:** desde Angular 17 el builder por defecto usa **esbuild** y Vite para el servidor de desarrollo. Los builds son varias veces más rápidos que con Webpack.
- **Tests:** desde Angular 21 los proyectos nuevos usan **Vitest** en lugar de Karma + Jasmine. `TestBed` sigue siendo el mismo.
- **Nombres:** la guía de estilo de Angular 20 sacó los sufijos. `ng generate component user-card` crea `user-card.ts`, `user-card.html` y `user-card.css`, y la clase se llama `UserCard`, no `UserCardComponent`.
- **SSR:** `@angular/ssr` reemplazó a Angular Universal, con hidratación incremental por defecto en Angular 22.
- **TypeScript:** Angular 22 requiere TypeScript 6.

## 12. Cómo migrar un proyecto viejo, paso a paso

La buena noticia: casi todo tiene una migración automática. La regla de oro es **subir de a una versión mayor por vez** y correr los tests en cada paso. La guía oficial en [angular.dev/update-guide](https://angular.dev/update-guide) te dice qué hacer para tu combinación exacta de versiones.

<div class="code-title">terminal</div>

```bash
# 1. Subir de versión, de a una mayor por vez (ejemplo: de 18 a 19)
ng update @angular/core@19 @angular/cli@19

# 2. Pasar a standalone (corre en tres pasadas: convertir, sacar módulos, bootstrap)
ng generate @angular/core:standalone

# 3. Control flow: *ngIf, *ngFor y ngSwitch → @if, @for, @switch
ng generate @angular/core:control-flow

# 4. Constructor → inject()
ng generate @angular/core:inject

# 5. @Input, @Output y queries → input(), output(), viewChild()...
ng generate @angular/core:signals

# 6. Limpieza
ng generate @angular/core:cleanup-unused-imports
ng generate @angular/core:self-closing-tag
ng generate @angular/core:ngclass-to-class
ng generate @angular/core:route-lazy-loading

# 7. Ya en Angular 22: @Injectable → @Service
ng generate @angular/core:service
```

Algunos consejos de orden práctico:

1. **Primero subí de versión, después modernizá.** Llegar a la 22 con el código viejo funcionando es un objetivo en sí mismo. Las migraciones de estilo se pueden hacer después y por partes.
2. **Hacé un commit por migración.** Si algo se rompe, sabés exactamente qué lo rompió.
3. **Zoneless es el paso más delicado.** Antes de sacar Zone.js, asegurate de que los componentes no dependan de que "algo" dispare la detección de cambios (como el ejemplo del reloj). Pasar el estado a signals primero hace que este paso sea casi gratis.
4. **No migres los formularios a la fuerza.** Signal Forms es nuevo; empezá por los formularios nuevos y migrá los viejos cuando los toques.

## Para cerrar

Si tuviera que elegir tres cosas para aprender primero, serían estas:

1. **Signals** (`signal`, `computed`, `input`), porque todo lo demás está construido encima.
2. **El control flow** (`@if`, `@for`), porque lo vas a ver en cada template.
3. **`inject()` y `httpResource()`**, porque cambian cómo se escribe casi todo componente que trae datos.

Con eso ya podés leer cualquier proyecto Angular moderno. El resto (Signal Forms, `@defer`, `@Service`, zoneless) se va sumando a medida que lo necesitás.

Y si querés el detalle de cada versión, el [changelog oficial](https://github.com/angular/angular/blob/main/CHANGELOG.md) y la documentación en [angular.dev](https://angular.dev) son las fuentes de verdad.
