> [!IMPORTANT]
> **Este repositorio se ha trasladado.** El código de `ng-hub-ui-utils` está en [`hub-ui`](https://github.com/hub-env/hub-ui/tree/main/projects/utils), con los demás paquetes de Hub UI. Las incidencias y los pull requests se abren allí. El paquete de npm es el mismo.

# ng-hub-ui-utils

[![NPM Version](https://img.shields.io/npm/v/ng-hub-ui-utils.svg)](https://www.npmjs.com/package/ng-hub-ui-utils)
[![License](https://img.shields.io/npm/l/ng-hub-ui-utils.svg)](LICENSE)

> Biblioteca de utilidades común para Angular, soporte fundamental del ecosistema Hub UI.

**Español** | [English](./README.md)

## 📝 Descripción

`ng-hub-ui-utils` es la biblioteca de utilidades fundamental de todo el ecosistema Hub UI. Proporciona un conjunto cuidado de funciones de apoyo agnósticas al framework, type guards, pipes standalone de Angular, un sistema flexible de overlay/popup, helpers de focus-trap y accesibilidad, compensación de scrollbar, un motor de transiciones fluidas y un sistema ligero de internacionalización (i18n). No incluye componentes visuales: en su lugar, da soporte al comportamiento compartido de bajo nivel utilizado por el resto de las bibliotecas `ng-hub-ui`, manteniéndose tree-shakable para que solo empaquetes lo que importes.

## 📑 Tabla de Contenidos

- [Descripción](#-descripción)
- [Documentación y ejemplos en vivo](#-documentación-y-ejemplos-en-vivo)
- [Familia de bibliotecas `ng-hub-ui`](#-familia-de-bibliotecas-ng-hub-ui)
- [Inspiración](#-inspiración)
- [Características](#-características)
- [Instalación](#-instalación)
- [Uso Rápido](#-uso-rápido)
- [Internacionalización (i18n)](#-internacionalización-i18n)
- [API de Utilidades](#-api-de-utilidades)
- [Componentes de Apoyo](#-componentes-de-apoyo)
- [Compatibilidad](#-compatibilidad)
- [Desarrollo](#-desarrollo)
- [Testing](#-testing)
- [Changelog](#-changelog)
- [Soporte e incidencias](#-soporte-e-incidencias)
- [Apoya el proyecto](#-apoya-el-proyecto)
- [Contribuciones](#-contribuciones)
- [Licencia](#-licencia)

## 📚 Documentación y ejemplos en vivo

Este paquete forma parte de [Hub UI](https://hubui.dev/en/), una colección de bibliotecas de componentes Angular para aplicaciones standalone.

- Documentación: https://hubui.dev/en/utils/overview/
- Ejemplos en vivo: https://hubui.dev/en/utils/examples/
- Hub UI: https://hubui.dev/en/

## 🧩 Familia de bibliotecas `ng-hub-ui`

Esta biblioteca forma parte del ecosistema **ng-hub-ui**:

- [**ng-hub-ui-accordion**](https://www.npmjs.com/package/ng-hub-ui-accordion) (obsoleta — usa ng-hub-ui-panels)
- [**ng-hub-ui-action-sheet**](https://www.npmjs.com/package/ng-hub-ui-action-sheet)
- [**ng-hub-ui-avatar**](https://www.npmjs.com/package/ng-hub-ui-avatar)
- [**ng-hub-ui-board**](https://www.npmjs.com/package/ng-hub-ui-board)
- [**ng-hub-ui-breadcrumbs**](https://www.npmjs.com/package/ng-hub-ui-breadcrumbs)
- [**ng-hub-ui-calendar**](https://www.npmjs.com/package/ng-hub-ui-calendar)
- [**ng-hub-ui-dropdown**](https://www.npmjs.com/package/ng-hub-ui-dropdown)
- [**ng-hub-ui-ds**](https://www.npmjs.com/package/ng-hub-ui-ds)
- [**ng-hub-ui-forms**](https://www.npmjs.com/package/ng-hub-ui-forms)
- [**ng-hub-ui-history**](https://www.npmjs.com/package/ng-hub-ui-history)
- [**ng-hub-ui-milestones**](https://www.npmjs.com/package/ng-hub-ui-milestones)
- [**ng-hub-ui-modal**](https://www.npmjs.com/package/ng-hub-ui-modal)
- [**ng-hub-ui-nav**](https://www.npmjs.com/package/ng-hub-ui-nav)
- [**ng-hub-ui-paginable**](https://www.npmjs.com/package/ng-hub-ui-paginable)
- [**ng-hub-ui-panels**](https://www.npmjs.com/package/ng-hub-ui-panels)
- [**ng-hub-ui-portal**](https://www.npmjs.com/package/ng-hub-ui-portal)
- [**ng-hub-ui-skeleton**](https://www.npmjs.com/package/ng-hub-ui-skeleton)
- [**ng-hub-ui-sortable**](https://www.npmjs.com/package/ng-hub-ui-sortable)
- [**ng-hub-ui-spreadsheet**](https://www.npmjs.com/package/ng-hub-ui-spreadsheet)
- [**ng-hub-ui-stepper**](https://www.npmjs.com/package/ng-hub-ui-stepper)
- [**ng-hub-ui-utils**](https://www.npmjs.com/package/ng-hub-ui-utils) ← Estás aquí

## 💡 Inspiración

Esta biblioteca de utilidades surge de la necesidad de proporcionar funciones de apoyo comunes, reutilizables y optimizadas para todo el ecosistema Hub UI. Inspirada en las mejores prácticas de desarrollo Angular y en las utilidades internas de bibliotecas como Angular Bootstrap y Material Design, proporciona herramientas esenciales para el desarrollo de componentes UI modernos.

## ✨ Características

### 🔧 Gestión de Focus y Accesibilidad

Utilidades para manejo avanzado del foco, trap de foco y navegación por teclado.

```typescript
import { getFocusableBoundaryElements, FOCUSABLE_ELEMENTS_SELECTOR } from 'ng-hub-ui-utils';

// Obtener elementos focusables en un contenedor
const [firstElement, lastElement] = getFocusableBoundaryElements(containerElement);

// Crear un trap de foco en un modal
const focusTrap = hubFocusTrap(ngZone, modalElement, stopFocusTrap$);
```

### 🪟 Servicio de Overlay

Sistema avanzado para crear overlays y componentes flotantes con posicionamiento flexible.

```typescript
import { OverlayService, OverlayConfig } from 'ng-hub-ui-utils';

@Component({
	selector: 'app-example'
})
export class ExampleComponent {
	constructor(private overlayService: OverlayService) {}

	openOverlay(elementRef: ElementRef) {
		// Crear overlay con configuración
		const overlayRef = this.overlayService.create({
			hasBackdrop: true,
			backdropClass: 'custom-backdrop'
		});

		// Configurar estrategia de posición
		const positionStrategy = this.overlayService
			.position()
			.flexibleConnectedTo(elementRef)
			.withPositions([
				{
					originX: 'start',
					originY: 'bottom',
					overlayX: 'start',
					overlayY: 'top'
				}
			]);

		// Renderiza un componente (o un TemplateRef) dentro del overlay; devuelve el elemento host
		const overlayElement = overlayRef.attach(MyComponent);
	}
}
```

**Apilamiento (z-index).** `OverlayRef` resuelve su z-index inline a través de los tokens del design-system — `var(--hub-overlay-zindex, 1000)` para el contenedor y `var(--hub-overlay-backdrop-zindex, 999)` para el backdrop — así que reapilar un overlay (p. ej. un dropdown por encima de un modal) es un override CSS normal, sin `!important`. Para una instancia concreta, pasa una capa explícita:

```typescript
this.overlayService.create({ zIndex: 1100 }); // OverlayConfig.zIndex: number | string — tiene prioridad sobre el token
```

### 🎯 Servicio Popup

`PopupService<T>` aloja un componente de popup creado dinámicamente y ejecuta su transición
de entrada y salida. Es una clase concreta: extiéndela cuando el popup necesite su propia
API, como abajo, o provéela mediante una factoría.

```typescript
import { PopupService } from 'ng-hub-ui-utils';

@Injectable()
export class MyPopupService extends PopupService<MyPopupComponent> {
	constructor() {
		super(MyPopupComponent);
	}

	openPopup(content?: string | TemplateRef<any>) {
		const { windowRef, transition$ } = super.open(content, {}, true);
		return { windowRef, transition$ };
	}
}
```

### 📜 Gestión de Scrollbar

Control inteligente de scrollbars con compensación de layout.

```typescript
import { ScrollBar } from 'ng-hub-ui-utils';

constructor(private scrollBar: ScrollBar) {}

openModal() {
  // Oculta scrollbar y compensa el espacio
  const reverter = this.scrollBar.hide();

  // Al cerrar el modal, restaura el scrollbar
  modalClose.subscribe(() => reverter());
}
```

### ⚡ Sistema de Transiciones

Utilidades para animaciones y transiciones fluidas con detección automática.

```typescript
import { hubRunTransition } from 'ng-hub-ui-utils';

// Ejecutar transición con callback
hubRunTransition(
	this.ngZone,
	element,
	(element, animation, context) => {
		// Lógica de inicio de transición
		element.classList.add('transitioning');

		return () => {
			// Cleanup al final de la transición
			element.classList.remove('transitioning');
		};
	},
	{
		animation: true,
		runningTransition: 'continue',
		context: { customData: 'value' }
	}
).subscribe(() => {
	console.log('Transición completada');
});
```

### 🌐 Internacionalización (i18n)

Sistema de traducción ligero basado en inyección de dependencias con un pipe reactivo. Registra los diccionarios de traducción en el arranque con `provideHubTranslation` y traduce claves en los templates con el pipe `translate`.

```typescript
import { provideHubTranslation, HubTranslationService, TranslatePipe } from 'ng-hub-ui-utils';

// En la configuración / providers de arranque de tu aplicación
bootstrapApplication(AppComponent, {
	providers: [
		provideHubTranslation({
			language: 'es',
			fallbackLanguage: 'en',
			dictionaries: {
				en: { greeting: 'Hello {name}!' },
				es: { greeting: '¡Hola {name}!' }
			}
		})
	]
});
```

```typescript
@Component({
	standalone: true,
	imports: [TranslatePipe],
	template: `
		<!-- Clave simple -->
		<p>{{ 'greeting' | translate }}</p>

		<!-- Con parámetros de interpolación -->
		<p>{{ 'greeting' | translate: { name: 'Carlos' } }}</p>
	`
})
export class ExampleComponent {}
```

Consulta [Internacionalización (i18n)](#-internacionalización-i18n) para la API completa.

### 🧰 Pipes Standalone de Angular

Conjunto completo de pipes de utilidad para validación, transformación y manipulación de datos.

```typescript
import { GetPipe, IsStringPipe, IsObjectPipe, IsObservablePipe, UcfirstPipe, UnwrapAsyncPipe } from 'ng-hub-ui-utils';

@Component({
	standalone: true,
	imports: [GetPipe, IsStringPipe, UcfirstPipe, UnwrapAsyncPipe],
	template: `
		<!-- Acceso seguro a propiedades anidadas -->
		<p>{{ user | get: 'address.city' : 'Desconocido' }}</p>

		<!-- Capitalizar primera letra -->
		<h1>{{ title | ucfirst }}</h1>

		<!-- Verificación de tipos en templates -->
		@if (value | isString) {
			<span>Es un string: {{ value }}</span>
		}

		<!-- Desempaquetar Observable o valor directo -->
		<div>{{ observableOrValue | unwrapAsync }}</div>
	`
})
export class ExampleComponent {
	user = { address: { city: 'Madrid' } };
	title = 'hola mundo';
	value: any = 'prueba';
	observableOrValue = of('Valor Observable');
}
```

**Pipes Disponibles:**

- **GetPipe** (`get`): Acceso seguro a propiedades anidadas con valores por defecto
- **IsStringPipe** (`isString`): Verifica si el valor es un string
- **IsObjectPipe** (`isObject`): Verifica si el valor es un objeto
- **IsObservablePipe** (`isObservable`): Verifica si el valor es un Observable
- **UcfirstPipe** (`ucfirst`): Capitaliza la primera letra de un string
- **UnwrapAsyncPipe** (`unwrapAsync`): Desempaqueta Observable o retorna valor directo

### 🛠️ Funciones de Utilidad General

Conjunto completo de helpers para validación, transformación y manipulación de datos.

```typescript
import {
	toInteger,
	toString,
	getValueInRange,
	isString,
	isNumber,
	isInteger,
	isDefined,
	isPromise,
	padNumber,
	regExpEscape,
	closest,
	reflow,
	removeAccents,
	getActiveElement
} from 'ng-hub-ui-utils';

// Conversiones seguras
const numValue = toInteger('42'); // 42
const strValue = toString(null); // ''

// Validaciones de tipo
if (isString(value)) {
	/* ... */
}
if (isPromise(result)) {
	/* ... */
}

// Manipulación de DOM
const parent = closest(element, '.container');
reflow(element); // Fuerza reflow del navegador

// Utilidades de string
const clean = removeAccents('niño'); // "nino"
const escaped = regExpEscape('hello?'); // "hello\\?"

// Gestión de foco
const activeEl = getActiveElement(); // Incluye shadow DOM
```

### 🎯 TypeScript completo

Tipado estricto en toda la biblioteca con interfaces y tipos bien definidos.

```typescript
// Tipos de transición
type TransitionStartFn<T> = (element: HTMLElement, animation: boolean, context: T) => TransitionEndFn | void;

interface TransitionOptions<T> {
	animation: boolean;
	runningTransition: 'continue' | 'stop';
	context?: T;
}

// Tipo para el reversor de scrollbar
type ScrollbarReverter = () => void;
```

### ⚡ Tree-shaking optimizado

Importa solo las utilidades que necesitas para optimizar el bundle.

```typescript
// Importaciones específicas
import { toInteger, isString } from 'ng-hub-ui-utils';
import { ScrollBar } from 'ng-hub-ui-utils';
import { hubRunTransition } from 'ng-hub-ui-utils';
import { GetPipe, UcfirstPipe } from 'ng-hub-ui-utils';
```

### 🏷️ Directiva Tooltip

Añade un tooltip ligero y tematizable a cualquier elemento con `HubTooltipDirective`
(`[hubTooltip]`). El tooltip se inserta en `<body>` (no se recorta) y aparece al pasar el
cursor o enfocar.

```typescript
import { HubTooltipDirective } from 'ng-hub-ui-utils';

@Component({
	standalone: true,
	imports: [HubTooltipDirective],
	template: `<button hubTooltip="Guardar cambios" hubTooltipPlacement="top">Guardar</button>`
})
export class ExampleComponent {}
```

> **Estilos (obligatorios desde 22.4.0).** El tooltip ya no inyecta su CSS en tiempo de
> ejecución: importa su hoja una vez en la aplicación (por ejemplo, en `styles.scss`), igual
> que la de `overlay`:
>
> ```scss
> @use 'ng-hub-ui-utils/styles/tooltip';
> ```

Inputs: `hubTooltip` (texto), `hubTooltipPlacement` (`top` | `bottom` | `left` | `right`,
por defecto `top`), `hubTooltipDelay` (ms de fundido, por defecto `150`), `hubTooltipShowDelay` (ms que tiene que
durar el paso del cursor antes de abrirse, por defecto `0`; el foco con teclado lo abre siempre al momento), `hubTooltipOffset`
(px, por defecto `8`).

**La posición es una preferencia, no una orden (desde 22.16.0).** Un tooltip que se abriría fuera
del borde de la ventana se abre por el lado contrario, en los cuatro bordes, y uno centrado sobre
un host pegado al borde en línea se desliza hacia dentro en lugar de voltear: voltear no arregla un
desbordamiento en el eje transversal. Solo cede cuando de verdad no cabe, así que un tooltip que no
necesitaba moverse no se mueve, y el encaje se recalcula mientras la etiqueta está abierta, al
redimensionar la ventana y al hacer scroll en cualquier contenedor por encima de ella. En RTL el
borde en línea es el otro y el volteo lo sigue, mientras que `hubTooltipPlacement="left"` sigue
significando el borde izquierdo del host.

Si venías escribiendo `hubTooltipPlacement="bottom"` a mano en cada pista de una cabecera, puedes
dejar de hacerlo: el atributo se sigue respetando allí donde cabe, pero ya no es lo que mantiene la
etiqueta en pantalla. La clase de la burbuja (`hub-tooltip--top`, `--bottom`, `--left`, `--right`)
nombra el lado en el que ha acabado, así que una flecha dibujada a partir de ella acompaña al
volteo.

> **`TooltipDirective` (`[tooltip]`) se eliminó en 22.14.0**, tras quedar obsoleta en 22.9.0.
> Sus nombres de input sin prefijo (`tooltip`, `placement`, `delay`, `offset`) pertenecían a
> cualquier directiva del elemento que los declarara, que es como chocaba con el `placement`
> propio de `[hubDropdown]` y con el input `tooltip` de `<hub-badge>`. La migración es
> atributo por atributo: `tooltip` → `hubTooltip`, `placement` → `hubTooltipPlacement`,
> `delay` → `hubTooltipDelay`, `offset` → `hubTooltipOffset`. Una plantilla que siga
> escribiendo `tooltip="…"` compila igual y no muestra nada, así que revisa el marcado además
> de los imports.

Muestra la etiqueta **solo mientras el host esté truncado** con `HubOverflowTooltipDirective`
(`[hubOverflowTooltip]`), que sigue el truncamiento en vivo con un `ResizeObserver` y un
`MutationObserver` y resuelve su tooltip a través de `HUB_TOOLTIP_ADAPTER`:

```html
<span class="label" [hubOverflowTooltip]="item.label">{{ item.label }}</span>
```

El elemento que se **señala con el ratón** y el que se **mide** no tienen por qué ser el mismo.
Por defecto lo son, pero un control cuyo texto lo recorta una caja interior los quiere separados:
la zona sensible es todo el control, mientras que la única caja capaz de declarar el
desbordamiento es la de dentro —un hijo que recorta su propio texto nunca deja que el
desbordamiento llegue al padre, así que medir el padre no detecta ninguno y el tooltip se
retira solo—. Apunta `hubOverflowTooltipMeasure` a esa caja con un selector CSS, que se resuelve
dentro del host:

```html
<div class="chip" [hubOverflowTooltip]="item.label" hubOverflowTooltipMeasure=".chip__title">
	<span class="chip__icon"></span>
	<span class="chip__title">{{ item.label }}</span>
</div>
```

Sin valor —o apuntando a algo que no existe— el host se mide a sí mismo, igual que antes.

Tematízalo desde cualquier ámbito con variables `--hub-tooltip-*`:

```css
.mi-ambito {
	--hub-tooltip-bg: var(--hub-sys-color-primary);
	--hub-tooltip-color: #fff;
	--hub-tooltip-border-radius: 999px;
	--hub-tooltip-opacity: 1;
}
```

Tokens disponibles: `--hub-tooltip-bg`, `--hub-tooltip-color`, `--hub-tooltip-opacity`,
`--hub-tooltip-padding-x`, `--hub-tooltip-padding-y`, `--hub-tooltip-border-radius`,
`--hub-tooltip-font-size`, `--hub-tooltip-font-weight`, `--hub-tooltip-line-height`,
`--hub-tooltip-max-width`, `--hub-tooltip-zindex`, `--hub-tooltip-transition-duration`,
`--hub-tooltip-shadow`, `--hub-tooltip-font-family`, `--hub-tooltip-white-space`,
`--hub-tooltip-text-align`.

Los dos últimos llegaron en 22.10.0, para el tooltip que lleva una frase en vez de un
nombre: se fijan en el **host**, el único elemento al que puedes llegar, porque la burbuja
vive en `<body>`, fuera de los estilos de cualquier componente.

#### Adaptador de tooltip para otras bibliotecas (`hubTooltipAdapter`)

El mismo motor de tooltip se expone como adaptador agnóstico para que las bibliotecas
hermanas puedan ofrecer el tooltip de hub-ui **sin depender de este paquete**. Conéctalo a
su token opcional de tooltip; por ejemplo, en badges o breadcrumbs:

```ts
import { hubTooltipAdapter } from 'ng-hub-ui-utils';
import { provideHubBadgeTooltip } from 'ng-hub-ui-badges';
import { provideHubBreadcrumbTooltip } from 'ng-hub-ui-breadcrumbs';

providers: [provideHubBadgeTooltip(hubTooltipAdapter), provideHubBreadcrumbTooltip(hubTooltipAdapter)];
```

Dentro de este paquete el mismo token funciona al revés: `[hubOverflowTooltip]` resuelve su
tooltip a través de `HUB_TOOLTIP_ADAPTER`, cuyo valor por defecto es `hubTooltipAdapter`.
Cámbialo para toda la aplicación, o para un subárbol, con `provideHubTooltip()`:

```ts
import { provideHubTooltip, HubTooltipAdapter } from 'ng-hub-ui-utils';

const myTooltip: HubTooltipAdapter = {
	attach(host, text, options) {
		/* … devuelve un HubTooltipHandle con update(text) y destroy() */
	}
};

providers: [provideHubTooltip(myTooltip)];
```

También están disponibles el `HubTooltipController` imperativo (el motor) y los tipos
`HubTooltipAdapter` / `HubTooltipHandle` / `HubTooltipOptions` / `HubTooltipPlacement`.
Consulta la sección
[Sinergias y agnosticidad](../../README.es.md#sinergias-y-agnosticidad) del ecosistema.

### 🔢 Primitivas de rejilla

La aritmética de la que está hecha una hoja de celdas, sin DOM y sin framework dentro. Una rejilla
tiene un puñado de problemas que cada implementación resuelve otra vez y falla en los mismos
sitios: dónde va el cursor en un borde, qué rectángulo describen dos esquinas, qué celda se ha
tragado un bloque combinado y qué pistas merece la pena dibujar. `ng-hub-ui-spreadsheet` está
construida sobre estas, y por eso se instala sin `@angular/cdk`.

```ts
import {
	resolveGridIntent,
	moveGridFocus,
	gridRangeBetween,
	buildSpanMap,
	anchorOf,
	gridWindow,
	growWindowToSpans
} from 'ng-hub-ui-utils';

// Una tecla leída como intención, para que la rejilla no acabe con un switch por navegador. La
// parada de tabulación que viaja es `gridCellTabIndex(cell, active, 'roving')`.
const intent = resolveGridIntent(event, { pageSize: 20 });

// El cursor, distinguiendo las tres respuestas posibles al final de una fila.
const next = moveGridFocus(cursor, { row: 0, col: 1 }, bounds, { horizontal: 'continuous' });

// Una selección guardada como dos esquinas: diez mil celdas no cuestan nada.
const range = gridRangeBetween(anchor, cursor);

// Bloques combinados: el cursor cae en el bloque y nunca dentro de él.
const spans = buildSpanMap([{ row: 4, col: 0, rowSpan: 3, colSpan: 2 }]);
const landing = anchorOf(spans, cursor);

// Solo lo que cubre la ventana, con los píxeles que habría ocupado el resto, para que la barra de
// desplazamiento siga diciendo la verdad. Y luego ensanchada hasta que cada bloque que toca esté
// entero.
const window = growWindowToSpans(
	gridWindow({ offset: scrollTop, viewport: height, sizes: 32, count: rows.length, pinned: 1 }),
	blocks,
	'row',
	32,
	{ count: rows.length, pinned: 1 }
);
```

También se exportan: `resolveGridEdge`, `isWithinGridRange`, `gridRangeCells`, `gridRangeSize`,
`clampGridRange`, `spanAt`, `isCovered`, `coversRange`, `gridCellTabIndex` y los tipos
`HubGridCoords`, `HubGridBounds`, `HubGridRange`, `HubGridSpan`, `HubGridSpanMap`, `HubGridWrap`,
`HubGridEdge`, `HubGridIntent`, `HubGridWindow` y `HubGridTrackSizes`.

También se exportan, para una selección de varios rectángulos: `isWithinGridSelection`,
`addGridRange`, `gridSelectionCells`, `gridSelectionSize`, `gridSelectionBounds`,
`clampGridSelection` y `gridSelectionTable`, que decide si una selección disjunta se puede copiar
—se puede cuando los rectángulos se alinean— y devuelve `null` cuando no hay ninguna tabla honesta
que escribir.

## 🚀 Instalación

```bash
npm install ng-hub-ui-utils
# o
yarn add ng-hub-ui-utils
```

## 📖 Uso Rápido

```typescript
// Importar utilidades específicas
import { toInteger, isString, ScrollBar, getFocusableBoundaryElements, GetPipe, UcfirstPipe } from 'ng-hub-ui-utils';

@Component({
	selector: 'app-example',
	standalone: true,
	imports: [GetPipe, UcfirstPipe],
	template: `
		<div #container>
			<h1>{{ title | ucfirst }}</h1>
			<p>{{ user | get: 'name' : 'Anónimo' }}</p>
		</div>
	`
})
export class ExampleComponent {
	constructor(private scrollBar: ScrollBar) {}

	@ViewChild('container') containerElement!: ElementRef<HTMLElement>;

	title = 'bienvenido';
	user = { name: 'Juan Pérez' };

	ngAfterViewInit() {
		// Obtener elementos focusables
		const [first, last] = getFocusableBoundaryElements(this.containerElement.nativeElement);

		// Conversión segura
		const value = toInteger('42');

		if (isString(this.title)) {
			console.log('Es un string');
		}
	}

	openOverlay() {
		// Ocultar scrollbar durante overlay
		const reverter = this.scrollBar.hide();

		// Restaurar al cerrar
		this.overlayRef.onClose(() => reverter());
	}
}
```

## Glass

Bajo la capa glass de `ng-hub-ui-ds` (un ancestro con `data-hub-glass` o `data-theme="glass"`), el contenedor de overlays lee la opacidad, el brillo, el desenfoque y el borde de la capa. Sin la capa conserva su fondo opaco y nada cambia. Un panel que ya se viste de glass, como el panel del dropdown de `ng-hub-ui-buttons`, no se duplica: el contenedor deja su propio fondo, desenfoque y sombra.

`provideHubGlassLight()` hace que el brillo de cada `.hub-glass-surface` siga al puntero. Escribe `--hub-glass-light-x` y `--hub-glass-light-y` en píxeles sobre todas las superficies de cristal que hay bajo el puntero (una tarjeta y el botón que tiene encima) y los quita cuando el puntero sale, así que el brillo solo aparece donde está el puntero. La intensidad, el tamaño y el color siguen en CSS (`--hub-sys-glass-light-*`). No hace nada en el servidor ni para quien prefiere movimiento reducido.

```ts
import { provideHubGlassLight } from 'ng-hub-ui-utils';

bootstrapApplication(App, { providers: [provideHubGlassLight()] });
```

## 🌐 Internacionalización (i18n)

El sistema de i18n (disponible desde `v1.2.0`) permite registrar diccionarios de traducción mediante inyección de dependencias y resolver claves de forma reactiva en los templates. Al actualizar las traducciones activas en tiempo de ejecución, cualquier pipe `translate` de la vista se refresca automáticamente.

### `provideHubTranslation(config?)`

Helper de provider de entorno que registra `HubTranslationService` y su configuración. Llámalo una sola vez en los providers de arranque de tu aplicación.

### `provideHubTranslationAdapter(factory)`

Usa este provider cuando la aplicación gestione las traducciones con Transloco, ngx-translate u otro servicio reactivo. La factoría se ejecuta una vez en el contexto de inyección de Angular y devuelve una fuente de diccionarios completos. Toda biblioteca Hub UI que use `HubTranslationService` recibe los cambios de idioma sin suscripciones en componentes.

```typescript
function provideHubTranslation(config?: HubTranslationConfig): EnvironmentProviders;
```

### `HubTranslationConfig`

```typescript
interface HubTranslationConfig {
	/** Mapa de código de idioma → diccionario de traducciones. */
	dictionaries?: Record<string, Record<string, any>>;
	/** Código del idioma activo (por defecto fallbackLanguage y, en su defecto, 'en'). */
	language?: string;
	/** Idioma de respaldo fusionado bajo el idioma activo (por defecto 'en'). */
	fallbackLanguage?: string;
}
```

La configuración también se expone a través del token de inyección `HUB_TRANSLATION_CONFIG` para escenarios avanzados.

### `HUB_TRANSLATION_PREFIX`

Token de inyección que acota las búsquedas de una biblioteca a un espacio de nombres a prueba
de colisiones, `HUBUI.<BIBLIOTECA>.*`. `TranslatePipe` resuelve primero la clave con prefijo y
recurre a la clave desnuda, así que un diccionario plano anterior al token sigue funcionando
sin tocarlo.

```typescript
providers: [{ provide: HUB_TRANSLATION_PREFIX, useValue: 'HUBUI.TABLE' }];
```

Junto a él se exportan los tipos del adaptador: `HubTranslationSource`,
`HubTranslationOverrides`, `HubTranslationAdapterConfig`, `HubTranslationAdapterFactory` y el
token `HUB_TRANSLATION_SOURCE` que registra `provideHubTranslationAdapter()`.

### `HubTranslationService`

Servicio inyectable que mantiene las traducciones activas y notifica a los suscriptores cuando cambian.

```typescript
@Injectable()
class HubTranslationService {
	/** Mapa plano de traducciones activas. */
	translations: Record<string, string>;
	/** Emite cada vez que se actualizan las traducciones activas. */
	translationObserver: Observable<Record<string, string>>;

	/** Resuelve una clave (admite notación con puntos) contra las traducciones activas. */
	getTranslation(key: string): any;
	/** Reemplaza las traducciones activas, fusionándolas sobre el diccionario de respaldo. */
	setTranslations(translations?: Record<string, string>): void;
}
```

```typescript
import { HubTranslationService } from 'ng-hub-ui-utils';

@Component({/* ... */})
export class LanguageSwitcherComponent {
	private translationSvc = inject(HubTranslationService);

	switchToSpanish() {
		// Cambia el diccionario activo en tiempo de ejecución; el pipe `translate` se actualiza solo.
		this.translationSvc.setTranslations({ greeting: '¡Hola {name}!' });
	}
}
```

### `TranslatePipe` (`translate`)

Pipe standalone impuro que resuelve una clave de traducción con parámetros de interpolación opcionales. Se suscribe al servicio para mantener la vista sincronizada cuando cambian las traducciones.

```typescript
// Clave simple
{{ 'greeting' | translate }}

// Con un objeto de parámetros de interpolación
{{ 'greeting' | translate: { name: 'Carlos' } }}

// Los parámetros también pueden escribirse en línea como un string de pseudo-objeto
{{ 'greeting' | translate: "{name: 'Carlos'}" }}
```

Si una clave no tiene traducción, se devuelve la propia clave. Los tokens de interpolación usan la sintaxis `{nombreParam}` (gestionada por la utilidad `interpolateString`).

### Utilidades de apoyo

Estas funciones dan soporte al sistema de i18n y se exportan para uso directo:

- `getValue(target: any, key: string): any` - Lee un valor anidado mediante una clave en notación con puntos.
- `interpolateString(text: string, params?: object): string` - Reemplaza los marcadores `{token}` en un string.
- `equals(o1: any, o2: any): boolean` - Comprobación de igualdad profunda usada para memoizar el valor del pipe.

## 📊 API de Utilidades

### Funciones de Conversión

- `toInteger(value: any): number` - Convierte a entero de forma segura
- `toString(value: any): string` - Convierte a string manejando null/undefined
- `getValueInRange(value: number, max: number, min?: number): number` - Limita valor a rango
- `padNumber(value: number): string` - Añade cero inicial a números

### Funciones de Validación

- `isString(value: any): value is string` - Verifica si es string
- `isNumber(value: any): value is number` - Verifica si es número válido
- `isInteger(value: any): value is number` - Verifica si es entero
- `isDefined(value: any): boolean` - Verifica si no es null/undefined
- `isPromise<T>(v: any): v is Promise<T>` - Verifica si es Promise

### Funciones de String

- `regExpEscape(text: string): string` - Escapa caracteres especiales para RegExp
- `removeAccents(str: string): string` - Remueve acentos de texto
- `interpolateString(expr?: string, params?: any, templateMatcher?: RegExp): string` - Sustituye los marcadores `{{ token }}`
- `generateUniqueId(length: number): string` - Id alfanumérico aleatorio, para el nodo del DOM que necesita uno

### Funciones de Objeto

- `equals(o1: any, o2: any): boolean` - Igualdad profunda
- `getValue(target: any, key: string): any` - Lee un valor anidado con clave en notación con puntos
- `isObject(item: any): boolean` - Indica si el valor es un objeto que no es un array
- `mergeDeep(target: any, source: any): any` - Mezcla recursiva; es el único helper de objetos profundo del paquete

### Utilidades de Signals

- `debouncedSignal<T>(source: Signal<T>, delay?: number | Signal<number>): Signal<T>` - Refleja una señal retrasando cada cambio; el retardo puede ser a su vez una señal

### Funciones de DOM

- `closest(element: HTMLElement, selector?: string): HTMLElement | null` - Busca elemento padre por selector
- `reflow(element: HTMLElement): DOMRect` - Fuerza reflow del navegador
- `getActiveElement(root?: Document | ShadowRoot): Element | null` - Obtiene elemento activo incluyendo Shadow DOM

### Resolución de acento

- `resolveHubAccent(value: string | null | undefined): string | null` - El resolutor de acento «cualquier color» compartido por la familia: una palabra suelta se convierte en `var(--hub-sys-color-<nombre>, <nombre>)`, un literal `#hex` / `rgb()` / `oklch()` / `var()` se devuelve tal cual, y un valor vacío devuelve `null`

### Funciones de color

- `parseColor(value): HubRgb | null` - Analiza hex (3/4/6/8), `rgb()`, `hsl()`, `oklch()`, `oklab()`, los 148 colores CSS con nombre y `transparent`, en sintaxis moderna y heredada. Sin DOM, así que funciona con SSR. Devuelve `null` — nunca lanza — ante lo que no puede resolver, incluidos `var()` y `currentColor`
- `toRgb(color): HubRgb | null` - Normaliza una cadena o un color ya analizado a canales
- `toHex(color): string | null` - Devuelve `#rrggbb`, o `#rrggbbaa` si es translúcido
- `isValidColor(value): boolean` - Indica si el analizador puede resolver la cadena
- `HUB_NAMED_COLORS: Readonly<Record<string, string>>` - Los 148 colores CSS con nombre

### Funciones de contraste

- `relativeLuminance(color): number | null` - Luminancia relativa WCAG 2, de 0 a 1
- `contrastRatio(a, b): number | null` - Ratio de contraste WCAG 2, de 1 a 21
- `contrastAPCA(text, background): number | null` - Contraste APCA, sensible a la polaridad
- `compositeOver(foreground, background): HubColor` - Compone un color translúcido sobre uno opaco
- `readableOn(background, metric?): string` - Negro o blanco, el que mejor se lea. Por defecto `'lightness'`, la misma decisión que toma `--hub-sys-color-*-on` en CSS; también admite `'apca'` y `'wcag'`
- `HUB_INK_LIGHTNESS_THRESHOLD: number` - Luminosidad OKLCh a partir de la cual una superficie lleva tinta oscura

### Funciones OKLCh

- `rgbToOklch(color): HubOklch` / `oklchToRgb(color): HubRgb` - Conversiones en el espacio en el que mezcla el sistema de diseño
- `maxSrgbChroma(l, h): number` - Croma máximo en gamut para un tono a una luminosidad dada. El gamut sRGB no es un cilindro — a L 0,578 el azul llega a 0,232 y el ámbar solo a 0,119 — así que una paleta no puede dar a todos los tonos el mismo croma absoluto
- `isInSrgbGamut(color): boolean` - Indica si el color sobrevive a la conversión a sRGB
- `clampToSrgbGamut(color): HubOklch` - Reduce el croma hasta que quepa, conservando luminosidad y tono

### Derivación de paleta

Un color de marca, toda la paleta — y los dos números que la mantienen honesta.

- `harmoniseSemantics(primary, options?): HubSemanticPalette | null` - Gira `success`, `warning`, `danger` e `info` hacia el tono de la marca y los devuelve en hexadecimal. La luminosidad se queda donde la tenía el ancla, porque sostiene el contraste por el que se eligió cada rol, salvo cuando el tono nuevo se leería peor con su tinta que el ancla: entonces se aleja de la tinta lo mínimo para recuperar el contraste del ancla, así que un rol derivado nunca se lee peor que el del sistema de diseño. El croma solo se reduce cuando el tono nuevo no puede sostenerlo dentro de sRGB
- `tintNeutrals(primary, options?): HubNeutralRamp | null` - Inclina la escala de grises (`100` … `900`) en la misma dirección, conservando la luminosidad de cada paso
- `HUB_MAX_HUE_SHIFT: number` (15) - Cuánto puede girar un rol, en grados. No es cuestión de gusto: `success` y `danger` están a 135,8° en OKLCh, y quien tiene deuteranopia los distingue solo por el tono. Un tono de marca entre ambos tira de los dos hacia dentro, así que la separación se cierra hasta el doble del tope; a 22,9° llegaría al suelo de 90°. Con 15° el peor caso queda en 105,8°
- `HUB_MAX_NEUTRAL_CHROMA: number` (0,015) - El croma máximo de un neutro teñido. Anclado en la escala que ya trae el sistema de diseño — `gray-600` mide 0,0165 y `gray-500`, 0,0145 — así que una escala teñida nunca resulta más colorida que el gris que ya se acepta como gris
- `HUB_SEMANTIC_ANCHORS` / `HUB_NEUTRAL_ANCHORS` - Los puntos de partida sin teñir, para que un producto que no armoniza nada siga obteniendo la paleta que envía la hoja de estilos
- Tipos: `HubSemanticRole`, `HubSemanticPalette`, `HubNeutralStep`, `HubNeutralRamp`, `HubHarmoniseOptions`, `HubTintNeutralsOptions`

```typescript
import { harmoniseSemantics, tintNeutrals } from 'ng-hub-ui-utils';

harmoniseSemantics('#6f42c1');
// { success: '#00866b', warning: '#ffbf71', danger: '#d8336b', info: '#4bc5ff' }

tintNeutrals('#6f42c1'); // grises escorados al violeta, con el croma nunca por encima de 0,015
```

Una marca sin tono propio —un gris puro— deja ambos conjuntos intactos: el tono OKLCh de un gris
es ruido de redondeo, y armonizar hacia él giraría todos los roles en una dirección que no ha
elegido nadie.

### Funciones de Focus

- `getFocusableBoundaryElements(element: HTMLElement): HTMLElement[]` - Obtiene primer y último elemento focusable
- `hubFocusTrap(zone, element, stopFocusTrap$, refocusOnClick?)` - Crea trampa de foco para modales/overlays
- `FOCUSABLE_ELEMENTS_SELECTOR: string` - Selector CSS para elementos focusables

### Arrastrar y soltar

La mitad agnóstica del arrastrar y soltar nativo de HTML5, compartida por las bibliotecas que
lo implementan. Las primitivas de interfaz —directivas de asa, hueco y previsualización— se
quedan en cada biblioteca, porque sus selectores y modelos de datos difieren.

- `HubDragDropService` - Coordinador provisto en la raíz. Un arrastre abarca dos instancias de componente y la carga nativa de `dataTransfer` no se puede leer durante `dragover`, así que un servicio compartido es el único canal fiable para saber qué se arrastra y desde dónde. Los propietarios se dan de alta con `register()` / `unregister()`; `begin()`, `setTarget()` y las señales de solo lectura `active` / `target` / `isDragging` describen el arrastre en curso. Solo coordina el estado: nunca modifica tus colecciones
- `moveItemInArray<T>(array, fromIndex, toIndex): void` / `transferArrayItem<T>(source, target, fromIndex, toIndex): void` / `copyArrayItem<T>(source, target, fromIndex, toIndex): void` - Movimientos de array in situ, equivalentes a los helpers homónimos de `@angular/cdk`
- `clamp(value, max)`, `computeTargetIndex(...)`, `toAbsoluteIndex(...)`, `containsNode(...)` - Aritmética de índices para listas paginadas y anidadas
- `resolveDropPosition(...)`, con `DropRect` y `DragAxis` - Dónde cae el puntero respecto a un elemento: `'before'` o `'after'`, sobre eje vertical, horizontal o de rejilla
- `createNativeDragImage(...)`, que devuelve `DragImageResult` - Genera la previsualización que muestra el navegador
- `createPointerDragSession(config: PointerDragSessionConfig): PointerDragSession` - Alternativa con Pointer Events para táctil, donde no se entregan los eventos nativos de arrastre
- Tipos: `DropPosition`, `DragPointerMode`, `DragContainerRef<T>`, `ActiveDrag<T>`, `DragTarget<T>`, `DragRegistration`

### Mensajes de los campos de formulario

- `HUB_FIELD_FEEDBACK: InjectionToken<Signal<HubFieldFeedbackPlacement>>` - Deja que un contenedor decida dónde muestran su mensaje de validación los campos de formulario que lleva dentro: `'bottom'`, bajo el control como en un formulario, o `'tooltip'`, en el que el campo se rodea con el color de peligro y el mensaje sale al pasar el ratón. Lo da un contenedor que coloca los campos como celdas, porque un mensaje bajo el control hace la fila más alta. Vive aquí para que la tabla de paginable y el spreadsheet puedan pedirlo sin depender de `ng-hub-ui-forms`, que es la librería que lo obedece
- Tipos: `HubFieldFeedbackPlacement` (`'bottom' | 'tooltip'`)

### Directivas

- `HubTooltipDirective` (`[hubTooltip]`) - Tooltip al pasar el cursor o enfocar, volteado lejos de los bordes de la ventana. Inputs: `hubTooltip`, `hubTooltipPlacement`, `hubTooltipDelay`, `hubTooltipShowDelay`, `hubTooltipOffset`
- `HubOverflowTooltipDirective` (`[hubOverflowTooltip]`) - Tooltip que solo aparece mientras la etiqueta está truncada. Inputs: `hubOverflowTooltip`, `placement`, `hubOverflowTooltipMeasure` (selector CSS, resuelto dentro del host, que nombra la caja cuyo recorte lo decide; por defecto, el propio host)
- `provideHubTooltip(adapter: HubTooltipAdapter)` y `HUB_TOOLTIP_ADAPTER` - Cambian la implementación que hay detrás de `[hubOverflowTooltip]`, para toda la aplicación o para un subárbol; por defecto, `hubTooltipAdapter`

### Pipes

#### GetPipe

```typescript
// Acceso seguro a propiedades anidadas
{{ object | get:'path.to.property':'valorPorDefecto' }}
```

#### IsStringPipe

```typescript
// Verificación de tipos
@if (value | isString) { <span>Valor string</span> }
```

#### IsObjectPipe

```typescript
// Verificación de objetos
@if (value | isObject) { <span>Valor objeto</span> }
```

#### IsObservablePipe

```typescript
// Verificación de Observables
@if (stream | isObservable) { <span>Stream Observable</span> }
```

#### UcfirstPipe

```typescript
// Capitalizar primera letra
{{ 'hola mundo' | ucfirst }}  <!-- Hola mundo -->
```

#### UnwrapAsyncPipe

```typescript
// Desempaquetar Observable o retornar valor directo
{
	{
		observableOrValue | unwrapAsync;
	}
}
```

### Servicios

#### OverlayService

```typescript
@Injectable({ providedIn: 'root' })
class OverlayService {
	create(config?: OverlayConfig): OverlayRef;
	position(): OverlayPosition;
}

class OverlayRef {
	// Renderiza una plantilla o un componente en el overlay y devuelve el elemento host, no un
	// ComponentRef: el overlay es dueño de la vista que ha creado y la destruye él mismo.
	attach(content: TemplateRef<unknown> | Type<unknown>, viewContainerRef?: ViewContainerRef): HTMLElement;
	detach(): void;
	dispose(): void;
	hasAttached(): boolean;
	updatePosition(): void;
	onBackdropClick(callback: () => void): void;
	// Solo se avisa al overlay superior, así que un dropdown dentro de un diálogo se queda con
	// Escape y deja el diálogo abierto.
	onKeydown(callback: (event: KeyboardEvent) => void): void;
}

class OverlayPosition {
	// El elemento al que está anclado el panel. El overlay lo vigila y lo sigue cuando se mueve.
	readonly origin: HTMLElement | null;
	flexibleConnectedTo(origin: ElementRef | HTMLElement): this;
	withPositions(positions: ConnectionPosition[]): this;
	// `start` / `end` son lógicos y se leen del elemento de origen; esto lo sobrescribe.
	withDirection(direction: 'ltr' | 'rtl' | null): this;
}
```

`HUB_DROPDOWN_POSITIONS` es la cadena de posiciones de reserva que quiere un dropdown —bajo
el origen, volteando por encima cuando no hay sitio—, expresada en términos lógicos para que
una sola lista sirva en ambas direcciones de lectura:

```typescript
import { HUB_DROPDOWN_POSITIONS } from 'ng-hub-ui-utils';

overlayService
	.position()
	.flexibleConnectedTo(origin)
	.withPositions([...HUB_DROPDOWN_POSITIONS]);
```

#### Encaje en la ventana (`viewport-fit`)

La aritmética que hay detrás de la estrategia de overlay y del tooltip, exportada por separado para
que un elemento flotante que no sea ninguno de los dos no tenga que escribir una tercera copia.
Trabaja con números planos, no toca el DOM y funciona igual en un renderizado de servidor.

```typescript
import { hubAnchorToViewport, hubToAnchorSide, hubToPhysicalSide, hubViewportOf } from 'ng-hub-ui-utils';

const rtl = getComputedStyle(host).direction === 'rtl';

const placed = hubAnchorToViewport({
	anchor: host.getBoundingClientRect(),
	box: { width: panel.offsetWidth, height: panel.offsetHeight },
	viewport: hubViewportOf(panel), // null en servidor: no voltea nada
	side: hubToAnchorSide('bottom', rtl), // 'block-start' | 'block-end' | 'inline-start' | 'inline-end'
	align: 'start', // lógico: se refleja en RTL
	offset: 8,
	margin: 0,
	rtl
});

// placed.x / placed.y son coordenadas de ventana: súmales scrollX / scrollY si el elemento está
// posicionado en absoluto. placed.side es dónde ha acabado y placed.flipped si eso fue un volteo.
panel.dataset['side'] = hubToPhysicalSide(placed.side, rtl);
```

El lado pedido se mantiene salvo que de verdad no pueda sostener la caja **y** el contrario tenga
más sitio, así que nada voltea gratis; el eje transversal se recorta en vez de voltearse, porque una
caja centrada sobre un ancla pegada al borde en línea desborda por ahí se abra por donde se abra.
Los lados son lógicos para que una sola regla de reserva sirva en ambas direcciones de lectura:
`hubToAnchorSide` y `hubToPhysicalSide` hacen el viaje de ida y vuelta desde un borde físico sin
cambiar lo que pidió quien llama.

También se exportan `hubFitsInViewport(point, size, viewport, margin?)`,
`hubClampToViewport(point, size, viewport, margin?)` y `hubOppositeSide(side)`.

#### ScrollBar Service

```typescript
@Injectable({ providedIn: 'root' })
class ScrollBar {
	hide(): ScrollbarReverter; // Oculta scrollbar con compensación
}
```

#### PopupService&lt;T&gt;

Es una clase genérica concreta, no abstracta: recibe el tipo del componente de popup en su
constructor y resuelve sus colaboradores con `inject()`, así que hay que crearla dentro de un
contexto de inyección: como subclase `@Injectable()`, o desde un proveedor de factoría.

```typescript
class PopupService<T> {
	constructor(componentType: Type<T>);
	open(
		content?: string | TemplateRef<any>,
		templateContext?: any,
		animation?: boolean
	): { windowRef: ComponentRef<T>; transition$: Observable<void> };
	close(animation?: boolean): Observable<void>;
}

// Los nodos y la vista que proyecta un popup; lo devuelve internamente el resolutor de contenido.
class ContentRef {
	constructor(nodes: Node[][], viewRef?: ViewRef, componentRef?: ComponentRef<any>);
}
```

### Utilidades de Transición

- `hubRunTransition<T>(zone, element, startFn, options)` - Sistema avanzado de transiciones con Observable
- `hubCompleteTransition(element)` - Completa una transición en ejecución en un elemento
- `getTransitionDurationMs(element)` - Obtiene duración de transición CSS en milisegundos
- `runInZone<T>(zone)` - Operador RxJS para ejecutar observables dentro de NgZone

## 🎨 Componentes de Apoyo

Esta biblioteca no incluye componentes visuales, sino utilidades de soporte que son utilizadas por otros componentes del ecosistema Hub UI:

| Utilidad        | Descripción                                     | Usado por                            |
| --------------- | ----------------------------------------------- | ------------------------------------ |
| Overlay Service | Sistema de posicionamiento flexible de overlays | ng-hub-ui-modal, ng-hub-ui-portal    |
| Focus Trap      | Manejo de foco en modales/overlays              | ng-hub-ui-modal, ng-hub-ui-portal    |
| Scrollbar       | Compensación de scrollbar                       | ng-hub-ui-modal, ng-hub-ui-portal    |
| Popup Service   | Anfitrión de popups creados dinámicamente       | ng-hub-ui-modal, ng-hub-ui-portal    |
| Transitions     | Animaciones fluidas                             | ng-hub-ui-accordion, ng-hub-ui-modal |
| Type Guards     | Funciones de validación de tipos                | ng-hub-ui-stepper                    |
| Pipes           | Utilidades de template                          | Todos los componentes Hub UI         |

## 🤝 Compatibilidad

- Angular 16+
- TypeScript 4.8+
- Node.js 16+
- Browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 🛠️ Desarrollo

```bash
git clone https://github.com/hub-env/ng-hub-ui-utils
cd ng-hub-ui-utils
npm install
npm run build
npm run test
```

### Scripts disponibles

```bash
npm run build:lib        # Construir biblioteca
npm run test:unit        # Tests unitarios
npm run test:e2e         # Tests end-to-end
npm run lint             # Linting
npm run format           # Formatear código
```

## 🧪 Testing

```typescript
import { TestBed } from '@angular/core/testing';
import { ScrollBar, toInteger, isString, GetPipe } from 'ng-hub-ui-utils';

describe('ng-hub-ui-utils', () => {
	it('should convert values safely', () => {
		expect(toInteger('42')).toBe(42);
		expect(toInteger('invalid')).toBe(NaN);
		expect(isString('hello')).toBe(true);
		expect(isString(42)).toBe(false);
	});

	it('should manage scrollbar', () => {
		const scrollBar = TestBed.inject(ScrollBar);
		const reverter = scrollBar.hide();

		expect(typeof reverter).toBe('function');
		reverter(); // Cleanup
	});

	it('should get nested properties safely', () => {
		const pipe = new GetPipe();
		const obj = { user: { name: 'Juan' } };

		expect(pipe.transform(obj, 'user.name')).toBe('Juan');
		expect(pipe.transform(obj, 'user.age', 0)).toBe(0);
	});
});
```

## 📋 Changelog

Todos los cambios relevantes están documentados en el [CHANGELOG.md](./CHANGELOG.md), siguiendo [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) y [Versionado Semántico](https://semver.org/spec/v2.0.0.html).

Cambios destacados recientes:

- **1.2.1** — Renombrado de los archivos internos de i18n y refresco de `TranslatePipe`; añadida una suite de tests para `HubTranslationService`.
- **1.2.0** — Añadido el sistema de i18n (`HubTranslationService`, `provideHubTranslation`, `TranslatePipe`, tokens de traducción) junto con las utilidades `equals`, `interpolateString` y `getValue`.

### Servicios externos de traducción

`HubTranslationService` es deliberadamente agnóstico al framework. Las aplicaciones con Transloco o ngx-translate pueden extraer el espacio de nombres de una biblioteca al cambiar el idioma y pasarlo a `setTranslations()`. Bibliotecas como Calendar, Stepper y Paginable consumen ese puente; sus README documentan el espacio de nombres que espera cada una.

```typescript
// Transloco: hubTranslation.setTranslations(transloco.translateObject('STEPPER'))
// ngx-translate: hubTranslation.setTranslations(translate.instant('STEPPER'))
```

## 🐛 Soporte e incidencias

- [Reportar bug](https://github.com/hub-env/hub-ui/issues)
- [Solicitar feature](https://github.com/hub-env/hub-ui/issues/new?template=feature_request.yml)
- [Repositorio](https://github.com/hub-env/ng-hub-ui-utils)
- **Autor**: [Carlos Morcillo Fernández](https://www.carlosmorcillo.com)

## ☕ Apoya el proyecto

Si Hub UI te ha sido útil, considera apoyar su desarrollo:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow.svg?style=flat-square&logo=buy-me-a-coffee)](https://buymeacoffee.com/carlosmorcillo)
[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub-red.svg?style=flat-square&logo=github)](https://github.com/sponsors/carlos-morcillo)

Tu apoyo ayuda a:

- 🚀 Mantener el proyecto activo
- 🐛 Resolver bugs más rápido
- ✨ Desarrollar nuevas características
- 📚 Mejorar la documentación

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Por favor:

1. 🍴 Fork el repositorio
2. 🌿 Crea una rama para tu feature (`git checkout -b feature/nueva-utilidad`)
3. ✍️ Commit tus cambios (`git commit -am 'feat: añade nueva utilidad'`)
4. 📤 Push a la rama (`git push origin feature/nueva-utilidad`)
5. 🔄 Abre un Pull Request

Consulta nuestras [guías de contribución](CONTRIBUTING.md) para más detalles.

## 💼 Soporte comercial

Mantengo estas librerías yo mismo: soy [Carlos Morcillo Fernández](https://www.carlosmorcillo.com), arquitecto frontend autónomo, y trabajo con equipos que construyen y mantienen aplicaciones Angular.

Si tu equipo depende de Hub-UI y necesita más de lo que se resuelve en un hilo de incidencias, eso es a lo que me dedico: auditorías de arquitectura, sistemas de diseño, migraciones de Angular y mentoría de equipos. Cuando el proyecto pide además diseño y un equipo completo, lo llevo por [Frog Hub](https://froghub.es), mi estudio de desarrollo.

Aquí están [los servicios](https://www.carlosmorcillo.com/servicios/) y aquí puedes [contarme tu proyecto](https://www.carlosmorcillo.com/contacto/).

## 📄 Licencia

MIT © colaboradores de Hub UI

```
MIT License

Copyright (c) 2025 Hub UI Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

⭐ **Si te gusta este proyecto, ¡no olvides darle una estrella en GitHub!**

[![GitHub stars](https://img.shields.io/github/stars/hub-env/ng-hub-ui-paginable.svg?style=social&label=Star)](https://github.com/hub-env/ng-hub-ui-paginable)
