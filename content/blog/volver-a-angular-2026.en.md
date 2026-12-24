---
title: "Coming back to Angular in 2026: from NgModules and *ngIf to signals, inject() and Angular 22"
description: "A guide with before and after examples for anyone who used Angular a few years ago and wants to catch up: standalone, control flow, inject(), signals, zoneless, OnPush by default, httpResource and Signal Forms."
date: 2026-12-24
tag: Angular
slug: coming-back-to-angular-2026
readingTime: 20 min
---

## Who this is for

If your last Angular project had a giant `AppModule`, `*ngIf` with `<ng-template #loading>`, services injected through the constructor and a `BehaviorSubject` for every piece of state, this article is for you.

Angular changed a lot between versions 14 and 22, but it did it gradually and without breaking everything: almost everything you knew still works. What changed is **the recommended way** to write each thing. And when you open a new project with `ng new`, what you see looks very little like what you remember.

The idea is to go through each change with a **before** example and a **now** example, explain why it exists, and finish with a plan to migrate an old project. At the time of writing, the stable version is **Angular 22.3**.

## The timeline in one minute

You don't need to memorize it, but it helps to understand why there are "layers" in the docs and on Stack Overflow.

| Version | Date | What matters |
| -- | -- | -- |
| 14 | Jun 2022 | Standalone components (in preview) and `inject()` usable in components |
| 15 | Nov 2022 | Stable standalone, functional guards and interceptors |
| 16 | May 2023 | Signals in preview, `takeUntilDestroyed`, required inputs |
| 17 | Nov 2023 | Control flow (`@if`, `@for`, `@switch`), `@defer`, esbuild builder, angular.dev |
| 17.1 to 17.3 | 2024 | `input()`, `model()`, `viewChild()`, `output()` |
| 18 | May 2024 | Experimental zoneless, `@let` (18.1) |
| 19 | Nov 2024 | `standalone: true` becomes the default, `linkedSignal`, `resource` |
| 20 | May 2025 | Stable signals, `*ngIf`/`*ngFor` deprecated, new style guide |
| 21 | Nov 2025 | Zoneless by default, Vitest by default, experimental Signal Forms |
| 22 | Jun 2026 | `OnPush` by default, stable Signal Forms, `@Service`, `injectAsync`, `fetch` by default |

If I had to sum it up in one sentence: **Angular went from modules + decorators + RxJS for everything, to functions + signals, with RxJS for what really is a stream.**

## The quick map: before and now

Before going into detail, this table works as an index. Each row has its own section below.

| Before | Now |
| -- | -- |
| `@NgModule` with `declarations` | Standalone components with `imports` |
| `platformBrowserDynamic().bootstrapModule(AppModule)` | `bootstrapApplication(App, appConfig)` |
| `*ngIf`, `*ngFor`, `[ngSwitch]` | `@if`, `@for`, `@switch` |
| `<ng-container *ngIf="x$ \| async as x">` | `@let x = data();` or signals |
| `constructor(private http: HttpClient)` | `private http = inject(HttpClient)` |
| `@Injectable({ providedIn: 'root' })` | `@Service()` |
| `BehaviorSubject` for state | `signal()`, `computed()`, `linkedSignal()` |
| `@Input()`, `@Output() x = new EventEmitter()` | `input()`, `output()`, `model()` |
| `@ViewChild`, `@ContentChildren` | `viewChild()`, `contentChildren()` |
| `ngOnDestroy` + `Subject` to unsubscribe | `DestroyRef`, `takeUntilDestroyed()` |
| Zone.js and `ChangeDetectionStrategy.Default` | Zoneless and `OnPush` by default |
| `HttpClientModule` | `provideHttpClient()` |
| `subscribe()` in `ngOnInit` to fetch data | `httpResource()`, `resource()`, `rxResource()` |
| `FormGroup`, `FormControl`, `formControlName` | Signal Forms: `form()` and `[formField]` |
| Guards and interceptors as classes | Functions (`CanActivateFn`, `HttpInterceptorFn`) |
| `@HostListener`, `@HostBinding` | The component's `host` property |
| `[ngClass]`, `[ngStyle]` | `[class]`, `[style]` |
| Karma + Jasmine | Vitest |
| `user.component.ts` | `user.ts` |

## 1. Goodbye NgModules: standalone components

This is the biggest change in how an app is organized. Before, every component had to be declared in a module, and the module decided what that component could use. Now **each component declares what it uses** in its own `imports`.

### Before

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

### Now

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

Three details that surprise you when you come back:

- **You no longer write `standalone: true`.** Since Angular 19 it's the default. If you see `standalone: true` in an example, it's from the transition period.
- **`provideX()` functions replace `XModule.forRoot()`.** `provideRouter`, `provideHttpClient`, `provideAnimations`... It's the same pattern for everything.
- **NgModules didn't disappear.** They still exist and work, and you'll live with them in older libraries. But new code doesn't need them.

## 2. The new control flow: `@if`, `@for` and `@switch`

Structural directives with an asterisk were replaced by blocks the compiler understands. You don't need to import anything, they read better and they're faster. `*ngIf`, `*ngFor` and `ngSwitch` have been deprecated since Angular 20.

### `*ngIf` → `@if`

Before:

```html
<div *ngIf="user; else loading">
  Hi, {{ user.name }}
</div>
<ng-template #loading>
  <app-spinner></app-spinner>
</ng-template>
```

Now:

```html
@if (user(); as u) {
  <div>Hi, {{ u.name }}</div>
} @else if (error()) {
  <p>We couldn't load the user.</p>
} @else {
  <app-spinner />
}
```

Notice two things: `@else if` exists (before you had to nest), and components can be self-closing with `<app-spinner />`.

### `*ngFor` → `@for`

Before:

```html
<li *ngFor="let user of users; trackBy: trackById; let i = index">
  {{ i + 1 }}. {{ user.name }}
</li>
<li *ngIf="users.length === 0">No users</li>
```

```typescript
trackById(index: number, user: User) {
  return user.id;
}
```

Now:

```html
@for (user of users(); track user.id; let i = $index) {
  <li>{{ i + 1 }}. {{ user.name }}</li>
} @empty {
  <li>No users</li>
}
```

`track` is now **required** and written inline, without a separate function. If the items don't have an id, you can use `track $index`. You also get `$first`, `$last`, `$even`, `$odd` and `$count`, plus the `@empty` block for an empty list.

### `[ngSwitch]` → `@switch`

Before:

```html
<div [ngSwitch]="role">
  <app-admin *ngSwitchCase="'admin'"></app-admin>
  <app-editor *ngSwitchCase="'editor'"></app-editor>
  <app-viewer *ngSwitchDefault></app-viewer>
</div>
```

Now:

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

Since Angular 21 you can stack several `@case` entries for the same block, like `reviewer` and `editor` above. And if `role` is a union type, you can close with `@default never;` so the compiler warns you when a new value shows up that you're not handling.

### `@let`: variables in the template

Before, to avoid repeating an `async` you used the `*ngIf="data$ | async as data"` trick, which also hid the block when the value was `0` or `''`. Now there are real variables:

```html
@let u = user();
@let total = u.items.length;

<h2>{{ u.name }}</h2>
<p>Has {{ total }} products</p>
```

### `@defer`: lazy loading in the template

Nothing like this existed before. With `@defer` you tell Angular to load the content (code included) only when it's needed:

```html
@defer (on viewport) {
  <app-comments [postId]="postId()" />
} @placeholder {
  <p>Comments show up as you scroll.</p>
} @loading (minimum 300ms) {
  <app-spinner />
}
```

Angular splits `app-comments` into its own JavaScript file and downloads it when the block enters the screen. There are other triggers: `on idle`, `on interaction`, `on hover`, `on timer(2s)` or `when condition()`.

## 3. Dependency injection: `inject()`, `@Service` and `injectAsync`

### `constructor(...)` → `inject()`

Before:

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

Now:

```typescript
@Component({ ... })
export class UserList {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = inject(API_URL);
}
```

It looks like plain sugar, but it has real advantages: you don't repeat parameters when extending a class, the token's type is inferred (goodbye `@Inject`), and above all **you can use `inject()` inside functions**. That's what made the functional guards, resolvers and interceptors we'll see later possible.

The only rule: `inject()` is called in an "injection context", that is, when initializing a field, in the constructor or inside a function Angular runs in that context (a guard, an interceptor, a factory).

### `@Injectable({ providedIn: 'root' })` → `@Service()`

Angular 22 added a shorter decorator for the most common case: a singleton service available across the whole app.

Before:

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
}
```

Now:

```typescript
import { Service } from '@angular/core';

@Service()
export class CartService {
  private http = inject(HttpClient);
}
```

`@Service()` is provided at the root automatically. If you don't want that (for example, because you'll provide it in a component), you use `@Service({ autoProvided: false })`. `@Injectable` still exists and is still valid, and there's an automatic migration: `ng generate @angular/core:service`.

### Services that load when needed: `injectAsync`

Another Angular 22 addition. If you have a heavy service that's rarely used, like one that exports to PDF with a big library, you can now load it lazily:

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

The `PdfExport` code isn't in the initial bundle: it's downloaded the first time someone hits "download".

## 4. Signals: the heart of the new Angular

If there's one concept you need to understand to feel comfortable, it's this one. A **signal** is a value that notifies when it changes. Angular knows exactly which parts of the template read each signal and updates only those.

### State with `BehaviorSubject` → `signal()` and `computed()`

Before:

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

Now:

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

What you need to know:

- **Reading** a signal means calling it like a function: `items()`.
- **Writing** is `set(value)` or `update(previous => next)`.
- `computed()` is a derived value: it recalculates only when something it reads changes, and stays cached in the meantime. You don't declare dependencies.
- There's no `subscribe` or `async`, so there's nothing to unsubscribe from.

### `effect()`: side effects

When you want to **do something** (not compute a value) every time a signal changes, you use `effect()`:

```typescript
constructor() {
  effect(() => {
    localStorage.setItem('cart', JSON.stringify(this.items()));
  });
}
```

A tip that will save you some pain: if you find yourself using `effect()` to copy one signal into another, what you wanted was almost always a `computed()` or a `linkedSignal()`.

### `linkedSignal()`: a derived value you can edit

Sometimes you need something computed from another value that the user can also change. The typical example: the selected option of a list, which has to go back to the first one when the list changes.

```typescript
options = input.required<string[]>();
selected = linkedSignal(() => this.options()[0]);

choose(option: string) {
  this.selected.set(option);
}
```

If new options arrive, `selected` is recalculated. In the meantime, the user can change it with `set()`.

### What about RxJS?

RxJS did **not** go away. It's still the best tool for event streams: searches with `debounceTime`, websockets, cancellation with `switchMap`. What changed is that you no longer use it to hold simple state. To move between the two worlds there's `@angular/core/rxjs-interop`:

```typescript
import { toSignal, toObservable } from '@angular/core/rxjs-interop';

// Observable → signal (unsubscribes on its own when the component is destroyed)
user = toSignal(this.userService.user$, { initialValue: null });

// signal → Observable
query$ = toObservable(this.query);
```

### Unsubscribing: `ngOnDestroy` → `takeUntilDestroyed()`

Before:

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

Now:

```typescript
constructor() {
  this.socket.messages$.pipe(takeUntilDestroyed()).subscribe(...);
}
```

If you need it outside the constructor, inject `DestroyRef` and pass it in: `takeUntilDestroyed(this.destroyRef)`.

## 5. Inputs, outputs and queries as functions

Every component decorator now has a function version that returns a signal.

### `@Input()` → `input()`

Before:

```typescript
@Input() user!: User;
@Input() size: 'sm' | 'lg' = 'sm';

ngOnChanges(changes: SimpleChanges) {
  if (changes['user']) {
    this.initials = this.user.name.split(' ').map((p) => p[0]).join('');
  }
}
```

Now:

```typescript
user = input.required<User>();
size = input<'sm' | 'lg'>('sm');

initials = computed(() =>
  this.user().name.split(' ').map((p) => p[0]).join(''),
);
```

The `!` goes away because `input.required` tells the compiler the value will always be there. And most `ngOnChanges` are replaced by a `computed()`. In the template it reads like any other signal: `{{ user().name }}`.

### `@Output()` → `output()`

Before:

```typescript
@Output() deleted = new EventEmitter<number>();

remove() {
  this.deleted.emit(this.user.id);
}
```

Now:

```typescript
deleted = output<number>();

remove() {
  this.deleted.emit(this.user().id);
}
```

Usage from the parent doesn't change: `<app-user-card (deleted)="onDeleted($event)" />`.

### Two-way binding: `model()`

Before, to make `[(value)]` work you had to write an `@Input() value` and an `@Output() valueChange` by hand. Now it's one line:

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

Before:

```typescript
@ViewChild('search') search!: ElementRef<HTMLInputElement>;

ngAfterViewInit() {
  this.search.nativeElement.focus();
}
```

Now:

```typescript
search = viewChild.required<ElementRef<HTMLInputElement>>('search');

constructor() {
  afterNextRender(() => this.search().nativeElement.focus());
}
```

The same exists for `viewChildren()`, `contentChild()` and `contentChildren()`. Since they're signals, you can use them inside a `computed()`.

### `@HostListener` / `@HostBinding` → `host`

Before:

```typescript
@HostBinding('class.active') isActive = false;
@HostListener('click') toggle() { this.isActive = !this.isActive; }
```

Now:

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

## 6. Change detection: bye Zone.js, hello OnPush

This is the most invisible part, but also the deepest one.

Before, Angular used **Zone.js**, a library that "patched" `setTimeout`, DOM events, promises and XHR to find out that *something* had happened. Then it checked **the whole** component tree just in case. It worked like magic, but it was slow in big apps and hard to debug.

Now Angular knows what changed because signals tell it. That's why:

- **Since Angular 21, new apps are zoneless**: they don't include Zone.js. Angular updates the view when a signal the template reads changes, when a template event happens, or when `markForCheck()` is called (which is what the `async` pipe does, for example).
- **Since Angular 22, `OnPush` is the default** for `changeDetection`. A component is only checked if an input changed, an event happened inside it, or a signal it reads changed.

What does this mean in practice? That this code, which used to "just work", no longer updates the screen:

```typescript
// ❌ With zoneless + OnPush the view never finds out
export class Clock {
  now = new Date();

  constructor() {
    setInterval(() => (this.now = new Date()), 1000);
  }
}
```

The fix is the natural one in the new Angular, using a signal:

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

If you have an old component that depends on the previous behavior, you can ask for it explicitly with `changeDetection: ChangeDetectionStrategy.Eager` (the new name for `Default`). When you update to 22 with `ng update`, a migration adds it where needed, so your app doesn't break when you upgrade.

## 7. Fetching data: from `subscribe` in `ngOnInit` to `httpResource`

### `HttpClientModule` → `provideHttpClient()`

We already saw it in `app.config.ts`. One Angular 22 detail: `HttpClient` uses **`fetch`** by default, so `withFetch()` is deprecated and can be removed. If you need upload progress, which `fetch` doesn't give you, you use `provideHttpClient(withXhr())`.

### Interceptors: class → function

Before:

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

Now:

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
```

### Loading data: `httpResource()`

This is the pattern that will save you the most code. Before, loading a user based on the route id, with its loading and error state, looked something like this:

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

Now:

```typescript
export class UserDetail {
  id = input.required<string>(); // comes from the route, thanks to withComponentInputBinding()

  user = httpResource<User>(() => `/api/users/${this.id()}`);
}
```

```html
@if (user.isLoading()) {
  <app-spinner />
} @else if (user.error()) {
  <p>We couldn't load the user.</p>
} @else if (user.hasValue()) {
  <h2>{{ user.value().name }}</h2>
}
```

When `id()` changes, `httpResource` cancels the previous request and makes a new one. It gives you `value()`, `isLoading()`, `error()`, `status()` and `reload()`, all as signals.

There are two siblings for other cases:

- `resource({ params, loader })` when loading is a function that returns a promise (for example, an SDK that doesn't use `HttpClient`).
- `rxResource({ params, stream })` when you already have a service that returns an Observable.

### Bonus: debounced search without RxJS

Angular 22 ships `debounced()`, which combined with `httpResource` solves the classic search box:

```typescript
query = signal('');
debouncedQuery = debounced(() => this.query(), 300);

results = httpResource<Product[]>(() => {
  const q = this.debouncedQuery.value();
  return q ? `/api/products?q=${encodeURIComponent(q)}` : undefined;
});
```

If the function returns `undefined`, no request is made.

## 8. Forms: from Reactive Forms to Signal Forms

Reactive Forms still work and aren't deprecated. But Angular 22 took **Signal Forms** out of experimental: a new way to write forms where the model is a signal and validations are declared in a schema.

Before:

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
    Invalid email
  </span>
  <input formControlName="password" type="password" />
  <button type="submit">Sign in</button>
</form>
```

Now:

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
      required(f.email, { message: 'Email is required' });
      email(f.email, { message: 'Invalid email' });
      required(f.password);
      minLength(f.password, 8, { message: 'At least 8 characters' });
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
  <button type="submit">Sign in</button>
</form>
```

The key ideas:

- The **model is a regular signal**. What the user types ends up in `model()`, and if you do `model.set(...)` the form updates. There's no `patchValue` or `getRawValue`.
- Each field is a function that returns its state: `loginForm.email().value()`, `.valid()`, `.errors()`, `.touched()`, `.dirty()`.
- `[formRoot]` on the `<form>` handles submit: it marks everything as touched, and if the form is valid it calls your `action`.
- Rules are functions: besides the validation ones you have `disabled()`, `hidden()` and `readonly()`, which can depend on other fields.

If you have a big app with Reactive Forms, you don't need to migrate everything. There's `SignalFormControl` to mix both worlds, and you can move form by form.

## 9. Router: everything is functional

### Lazy loading a component

Before, you had to create a module just to lazy load a section:

```typescript
{ path: 'admin', loadChildren: () => import('./admin/admin.module').then((m) => m.AdminModule) }
```

Now you load the component directly, or a routes file:

```typescript
export const routes: Routes = [
  { path: 'users/:id', loadComponent: () => import('./user-detail').then((m) => m.UserDetail) },
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES) },
];
```

### Guards: class → function

Before:

```typescript
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate() {
    return this.auth.isLoggedIn() ? true : this.router.parseUrl('/login');
  }
}
```

Now:

```typescript
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? true : inject(Router).parseUrl('/login');
};
```

```typescript
{ path: 'admin', canActivate: [authGuard], loadComponent: () => import('./admin') }
```

### Route parameters as inputs

With `provideRouter(routes, withComponentInputBinding())`, route parameters, query params and resolver data arrive as component inputs. That's what we used in the `httpResource` example: `id = input.required<string>()`. No more `ActivatedRoute` + `paramMap` + `subscribe` for the basics.

An Angular 22 change worth knowing: `paramsInheritanceStrategy` is now `'always'` by default, so a child route inherits the parameters of all its parent routes. If your app relied on the old behavior, set it to `'emptyOnly'`.

## 10. Templates that look more like TypeScript

Template expressions gained syntax with every version. Some things you can write today that you couldn't before:

```html
<!-- Template literals -->
<img [alt]="`Photo of ${user().name}`" />

<!-- Spread in arrays and objects (21.1) -->
<app-chart [series]="[...base(), ...extra()]" />

<!-- Arrow functions (21.2) -->
<p>Active: {{ users().filter((u) => u.active).length }}</p>

<!-- instanceof (21.2), with the class exposed on the component -->
@if (error() instanceof HttpErrorResponse) { ... }

<!-- Classes and styles without ngClass or ngStyle -->
<div [class]="{ active: isActive(), disabled: isDisabled() }"
     [style.width.px]="width()"></div>
```

`[ngClass]` and `[ngStyle]` still work, but `[class]` and `[style]` do the same without importing anything. There are automatic migrations for both.

## 11. Tooling: build, tests and file names

- **Build:** since Angular 17 the default builder uses **esbuild**, with Vite for the dev server. Builds are several times faster than with Webpack.
- **Tests:** since Angular 21 new projects use **Vitest** instead of Karma + Jasmine. `TestBed` is still the same.
- **Names:** the Angular 20 style guide dropped the suffixes. `ng generate component user-card` creates `user-card.ts`, `user-card.html` and `user-card.css`, and the class is called `UserCard`, not `UserCardComponent`.
- **SSR:** `@angular/ssr` replaced Angular Universal, with incremental hydration by default in Angular 22.
- **TypeScript:** Angular 22 requires TypeScript 6.

## 12. How to migrate an old project, step by step

The good news: almost everything has an automatic migration. The golden rule is to **move up one major version at a time** and run the tests at every step. The official guide at [angular.dev/update-guide](https://angular.dev/update-guide) tells you what to do for your exact combination of versions.

<div class="code-title">terminal</div>

```bash
# 1. Upgrade, one major version at a time (example: from 18 to 19)
ng update @angular/core@19 @angular/cli@19

# 2. Move to standalone (runs in three passes: convert, remove modules, bootstrap)
ng generate @angular/core:standalone

# 3. Control flow: *ngIf, *ngFor and ngSwitch → @if, @for, @switch
ng generate @angular/core:control-flow

# 4. Constructor → inject()
ng generate @angular/core:inject

# 5. @Input, @Output and queries → input(), output(), viewChild()...
ng generate @angular/core:signals

# 6. Cleanup
ng generate @angular/core:cleanup-unused-imports
ng generate @angular/core:self-closing-tag
ng generate @angular/core:ngclass-to-class
ng generate @angular/core:route-lazy-loading

# 7. Once on Angular 22: @Injectable → @Service
ng generate @angular/core:service
```

Some practical advice on ordering:

1. **Upgrade first, modernize later.** Getting to 22 with the old code still working is a goal in itself. Style migrations can come later and in parts.
2. **Make one commit per migration.** If something breaks, you know exactly what broke it.
3. **Zoneless is the most delicate step.** Before removing Zone.js, make sure components don't rely on "something" triggering change detection (like the clock example). Moving state to signals first makes this step almost free.
4. **Don't force the forms migration.** Signal Forms is new; start with new forms and migrate the old ones when you touch them.

## Wrapping up

If I had to pick three things to learn first, they'd be these:

1. **Signals** (`signal`, `computed`, `input`), because everything else is built on top of them.
2. **Control flow** (`@if`, `@for`), because you'll see it in every template.
3. **`inject()` and `httpResource()`**, because they change how almost every component that fetches data is written.

With that you can already read any modern Angular project. The rest (Signal Forms, `@defer`, `@Service`, zoneless) adds up as you need it.

And if you want the details of each version, the [official changelog](https://github.com/angular/angular/blob/main/CHANGELOG.md) and the docs at [angular.dev](https://angular.dev) are the sources of truth.
