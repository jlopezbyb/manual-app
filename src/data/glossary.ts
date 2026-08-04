export type Categoria = 'typescript' | 'nodejs' | 'express' | 'clean-architecture';

export interface GlossaryEntry {
  id: string;
  categoria: Categoria;
  termino: string;
  traduccion: string;
  resumen: string;
  explicacion: string;
  ejemplo: string;
  tags: string[];
}

export const CATEGORIAS: { id: Categoria; label: string; color: string }[] = [
  { id: 'typescript', label: 'TypeScript', color: 'var(--ts)' },
  { id: 'nodejs', label: 'Node.js', color: 'var(--node)' },
  { id: 'express', label: 'Express', color: 'var(--express)' },
  { id: 'clean-architecture', label: 'Clean Architecture', color: 'var(--clean)' },
];

export const GLOSSARY: GlossaryEntry[] = [

/* ---------------------------------------------------------------- */
/* TYPESCRIPT                                                        */
/* ---------------------------------------------------------------- */
{ id:'ts-type', categoria:'typescript', termino:'type', traduccion:'tipo', resumen:'Crea un alias para un tipo.',
  explicacion:'La palabra clave "type" define un alias de tipo: le pone un nombre a una forma de dato (un objeto, una union, una funcion, etc). No crea un valor nuevo en tiempo de ejecucion, solo existe para el chequeo de tipos y desaparece al compilar a JavaScript.',
  ejemplo:'type Usuario = {\n  id: number;\n  nombre: string;\n  activo: boolean;\n};\n\nconst user: Usuario = { id: 1, nombre: "Ana", activo: true };',
  tags:['alias','tipos','type alias'] },

{ id:'ts-interface', categoria:'typescript', termino:'interface', traduccion:'interfaz', resumen:'Define la forma (contrato) de un objeto o clase.',
  explicacion:'Una interfaz describe que propiedades y metodos debe tener un objeto. A diferencia de "type", una interfaz se puede extender con "extends" y se puede volver a declarar para agregarle mas propiedades (declaration merging). Se usa mucho para modelar objetos de negocio y contratos entre clases.',
  ejemplo:'interface Producto {\n  id: number;\n  precio: number;\n  disponible?: boolean; // propiedad opcional\n}\n\nfunction mostrar(p: Producto) {\n  console.log(p.id, p.precio);\n}',
  tags:['contrato','forma','shape'] },

{ id:'ts-class', categoria:'typescript', termino:'class', traduccion:'clase', resumen:'Define un molde para crear objetos con estado y comportamiento.',
  explicacion:'Una clase agrupa propiedades (estado) y metodos (comportamiento). Se instancia con "new" para crear objetos concretos. TypeScript le agrega a las clases de JavaScript tipado de propiedades, modificadores de acceso (public, private, protected) y otras herramientas de programacion orientada a objetos.',
  ejemplo:'class Animal {\n  nombre: string;\n\n  constructor(nombre: string) {\n    this.nombre = nombre;\n  }\n\n  hablar(): string {\n    return this.nombre + " hace un sonido";\n  }\n}\n\nconst perro = new Animal("Firulais");',
  tags:['clase','poo','objetos'] },

{ id:'ts-extends', categoria:'typescript', termino:'extends', traduccion:'extiende', resumen:'Hereda de una clase o interfaz.',
  explicacion:'Se usa para que una clase herede propiedades y metodos de otra clase (herencia), o para que una interfaz incluya los campos de otra interfaz. La clase o interfaz que extiende recibe todo lo de la original y puede agregar o sobrescribir cosas.',
  ejemplo:'class Empleado extends Animal {\n  salario: number;\n  constructor(nombre: string, salario: number) {\n    super(nombre);\n    this.salario = salario;\n  }\n}',
  tags:['herencia','heredar'] },

{ id:'ts-implements', categoria:'typescript', termino:'implements', traduccion:'implementa', resumen:'Obliga a una clase a cumplir con una interfaz.',
  explicacion:'Cuando una clase usa "implements" con una interfaz, TypeScript verifica que la clase tenga todas las propiedades y metodos que esa interfaz exige. Es una forma de asegurar que una clase respeta un contrato definido aparte.',
  ejemplo:'interface Volador {\n  volar(): void;\n}\n\nclass Ave implements Volador {\n  volar() {\n    console.log("El ave vuela");\n  }\n}',
  tags:['contrato','cumplir'] },

{ id:'ts-public', categoria:'typescript', termino:'public', traduccion:'publico', resumen:'Modificador de acceso: visible desde cualquier lugar (valor por defecto).',
  explicacion:'Es el nivel de acceso por defecto en TypeScript. Una propiedad o metodo "public" se puede leer y usar desde cualquier parte del programa, dentro y fuera de la clase.',
  ejemplo:'class Cuenta {\n  public saldo: number = 0;\n}\n\nconst c = new Cuenta();\nc.saldo = 100; // permitido, es publico',
  tags:['acceso','visibilidad'] },

{ id:'ts-private', categoria:'typescript', termino:'private', traduccion:'privado', resumen:'Modificador de acceso: solo visible dentro de la misma clase.',
  explicacion:'Una propiedad o metodo marcado como "private" solo puede usarse dentro de la clase donde fue declarado, ni siquiera las clases hijas pueden acceder. Sirve para ocultar detalles internos que no deberian tocarse desde afuera.',
  ejemplo:'class Cuenta {\n  private saldo: number = 0;\n\n  depositar(monto: number) {\n    this.saldo += monto;\n  }\n}\n\nconst c = new Cuenta();\n// c.saldo = 100; -> Error: es privado',
  tags:['acceso','visibilidad','encapsulamiento'] },

{ id:'ts-protected', categoria:'typescript', termino:'protected', traduccion:'protegido', resumen:'Modificador de acceso: visible en la clase y en sus subclases.',
  explicacion:'Similar a "private", pero las clases que heredan (extends) si pueden acceder a los miembros protegidos. Se usa cuando se quiere ocultar algo del mundo exterior pero permitir que las subclases lo usen.',
  ejemplo:'class Vehiculo {\n  protected velocidad: number = 0;\n}\n\nclass Auto extends Vehiculo {\n  acelerar() {\n    this.velocidad += 10; // permitido por ser protected\n  }\n}',
  tags:['acceso','visibilidad','herencia'] },

{ id:'ts-readonly', categoria:'typescript', termino:'readonly', traduccion:'solo lectura', resumen:'Impide reasignar una propiedad despues de inicializada.',
  explicacion:'Marca una propiedad como de solo lectura: se le puede asignar un valor una vez (en la declaracion o en el constructor) pero luego no se puede modificar. Ayuda a evitar cambios accidentales sobre datos que no deberian mutar.',
  ejemplo:'class Punto {\n  readonly x: number;\n  readonly y: number;\n  constructor(x: number, y: number) {\n    this.x = x;\n    this.y = y;\n  }\n}\n\nconst p = new Punto(1, 2);\n// p.x = 5; -> Error: es readonly',
  tags:['inmutable','constante'] },

{ id:'ts-static', categoria:'typescript', termino:'static', traduccion:'estatico', resumen:'Pertenece a la clase, no a las instancias.',
  explicacion:'Una propiedad o metodo "static" vive en la clase misma, no en cada objeto creado con "new". Se accede usando el nombre de la clase directamente y sirve para utilidades o contadores compartidos entre todas las instancias.',
  ejemplo:'class Contador {\n  static total = 0;\n\n  static incrementar() {\n    Contador.total++;\n  }\n}\n\nContador.incrementar();\nconsole.log(Contador.total); // 1',
  tags:['clase','compartido'] },

{ id:'ts-abstract', categoria:'typescript', termino:'abstract', traduccion:'abstracto', resumen:'Clase o metodo base que no se puede instanciar directamente.',
  explicacion:'Una clase "abstract" define una base comun para otras clases, pero no se puede crear un objeto directamente con "new" a partir de ella. Los metodos abstractos declaran una firma que las subclases estan obligadas a implementar.',
  ejemplo:'abstract class Forma {\n  abstract area(): number;\n}\n\nclass Cuadrado extends Forma {\n  constructor(private lado: number) { super(); }\n  area() { return this.lado * this.lado; }\n}',
  tags:['clase base','herencia'] },

{ id:'ts-enum', categoria:'typescript', termino:'enum', traduccion:'enumeracion', resumen:'Define un conjunto fijo de valores con nombre.',
  explicacion:'Un "enum" agrupa un conjunto de constantes con nombre bajo un mismo tipo, muy util para representar estados o categorias limitadas (por ejemplo dias de la semana o estados de un pedido) de forma legible en vez de usar numeros o strings sueltos.',
  ejemplo:'enum Estado {\n  Pendiente,\n  Enviado,\n  Entregado,\n}\n\nconst estadoActual: Estado = Estado.Enviado;',
  tags:['constantes','estados'] },

{ id:'ts-namespace', categoria:'typescript', termino:'namespace', traduccion:'espacio de nombres', resumen:'Agrupa codigo relacionado bajo un mismo nombre.',
  explicacion:'Los "namespace" permiten organizar codigo relacionado (tipos, funciones, clases) dentro de un mismo bloque con nombre, evitando choques de nombres. Hoy en dia se usan poco porque los modulos de ES (import/export) cumplen ese rol de forma mas moderna.',
  ejemplo:'namespace Validaciones {\n  export function esEmail(texto: string): boolean {\n    return texto.includes("@");\n  }\n}\n\nValidaciones.esEmail("a@b.com");',
  tags:['modulo','organizacion'] },

{ id:'ts-declare', categoria:'typescript', termino:'declare', traduccion:'declarar', resumen:'Le informa a TypeScript que algo existe, sin implementarlo.',
  explicacion:'Se usa para describir tipos de codigo que existe en otro lado (una libreria en JavaScript puro, una variable global inyectada por el navegador, etc). No genera codigo, solo le da informacion de tipos al compilador.',
  ejemplo:'declare const VERSION_APP: string;\n\nconsole.log("Version:", VERSION_APP);',
  tags:['ambient','tipos externos'] },

{ id:'ts-as', categoria:'typescript', termino:'as', traduccion:'como / conversion de tipo', resumen:'Fuerza a TypeScript a tratar un valor como otro tipo.',
  explicacion:'La aserción de tipo con "as" le dice al compilador "confia en mi, este valor es de este tipo", sin cambiar nada en tiempo de ejecucion. Es util cuando uno sabe mas del tipo real que lo que TypeScript puede inferir, pero hay que usarla con cuidado porque no valida nada de verdad.',
  ejemplo:'const valor: unknown = "hola mundo";\nconst texto = valor as string;\nconsole.log(texto.toUpperCase());',
  tags:['aserción','type assertion','cast'] },

{ id:'ts-is', categoria:'typescript', termino:'is', traduccion:'es (guarda de tipo)', resumen:'Define una funcion que actua como guarda de tipo (type guard).',
  explicacion:'Se usa en el tipo de retorno de una funcion para indicar que, si devuelve true, TypeScript puede "estrechar" el tipo de la variable analizada dentro del bloque donde se llamo la funcion. Sirve para escribir validaciones reutilizables que ademas informan al compilador.',
  ejemplo:'function esString(valor: unknown): valor is string {\n  return typeof valor === "string";\n}\n\nfunction imprimir(valor: unknown) {\n  if (esString(valor)) {\n    console.log(valor.toUpperCase());\n  }\n}',
  tags:['type guard','estrechamiento','narrowing'] },

{ id:'ts-keyof', categoria:'typescript', termino:'keyof', traduccion:'claves de', resumen:'Obtiene un tipo union con los nombres de las propiedades de otro tipo.',
  explicacion:'Aplicado sobre un tipo de objeto, "keyof" devuelve un tipo union formado por los nombres (strings) de todas sus propiedades. Es muy util para escribir funciones genericas que acceden a propiedades de forma segura.',
  ejemplo:'interface Persona {\n  nombre: string;\n  edad: number;\n}\n\ntype ClavePersona = keyof Persona; // "nombre" | "edad"\n\nfunction obtener(p: Persona, clave: ClavePersona) {\n  return p[clave];\n}',
  tags:['claves','propiedades'] },

{ id:'ts-typeof', categoria:'typescript', termino:'typeof', traduccion:'tipo de', resumen:'Obtiene el tipo de una variable o valor existente.',
  explicacion:'En el contexto de tipos, "typeof" toma el tipo de una variable ya declarada para reutilizarlo en otra parte, evitando duplicar la definicion. Es distinto del "typeof" de JavaScript que se usa en tiempo de ejecucion para saber el tipo primitivo de un valor.',
  ejemplo:'const configPorDefecto = { host: "localhost", puerto: 3000 };\n\ntype Config = typeof configPorDefecto;\n\nconst otraConfig: Config = { host: "0.0.0.0", puerto: 8080 };',
  tags:['inferencia','reutilizar tipo'] },

{ id:'ts-in-mapped', categoria:'typescript', termino:'in (tipos mapeados)', traduccion:'en', resumen:'Recorre las claves de un tipo para construir otro tipo nuevo.',
  explicacion:'Dentro de un tipo mapeado, "in" itera sobre cada clave de una union (por ejemplo, generada con keyof) para producir un nuevo tipo aplicando una transformacion a cada propiedad. Es la base de utilidades como Partial o Readonly.',
  ejemplo:'type SoloLectura<T> = {\n  readonly [K in keyof T]: T[K];\n};\n\ninterface Config { host: string; puerto: number; }\ntype ConfigFija = SoloLectura<Config>;',
  tags:['tipos mapeados','mapped types'] },

{ id:'ts-infer', categoria:'typescript', termino:'infer', traduccion:'inferir', resumen:'Extrae un tipo dentro de un tipo condicional.',
  explicacion:'Se usa dentro de tipos condicionales para "capturar" y nombrar una parte de un tipo que todavia no se conoce, dejando que TypeScript la infiera segun el contexto. Es una herramienta avanzada usada en utilidades de tipos, como para obtener el tipo de retorno de una funcion.',
  ejemplo:'type TipoDeRetorno<F> = F extends (...args: any[]) => infer R ? R : never;\n\nfunction saludar() { return "hola"; }\ntype R = TipoDeRetorno<typeof saludar>; // string',
  tags:['tipos condicionales','avanzado'] },

{ id:'ts-never', categoria:'typescript', termino:'never', traduccion:'nunca', resumen:'Representa un valor que nunca ocurre.',
  explicacion:'Se usa para funciones que nunca terminan normalmente (siempre lanzan una excepcion o quedan en un bucle infinito) o para representar una rama del codigo que, en teoria, jamas deberia alcanzarse. Es util para que TypeScript detecte casos no cubiertos en un switch.',
  ejemplo:'function lanzarError(mensaje: string): never {\n  throw new Error(mensaje);\n}',
  tags:['nunca','imposible'] },

{ id:'ts-unknown', categoria:'typescript', termino:'unknown', traduccion:'desconocido', resumen:'Tipo seguro para valores de tipo indeterminado.',
  explicacion:'Representa un valor del que no se sabe el tipo todavia, similar a "any" pero mas seguro: no se puede usar el valor (llamar metodos, acceder propiedades) hasta verificar o afirmar su tipo real. Es la opcion recomendada frente a "any" cuando el dato viene de una fuente externa (por ejemplo una API).',
  ejemplo:'function procesar(dato: unknown) {\n  if (typeof dato === "string") {\n    console.log(dato.toUpperCase());\n  }\n}',
  tags:['tipo seguro','desconocido'] },

{ id:'ts-any', categoria:'typescript', termino:'any', traduccion:'cualquiera', resumen:'Desactiva el chequeo de tipos para un valor.',
  explicacion:'Le dice a TypeScript que no verifique el tipo de esa variable: se puede asignar cualquier cosa y llamar cualquier metodo sin que el compilador se queje. Es util para migraciones graduales desde JavaScript, pero abusar de "any" elimina las ventajas de usar TypeScript.',
  ejemplo:'let dato: any = 5;\ndato = "ahora soy un string";\ndato.metodoQueNoExiste(); // no marca error, pero puede fallar en tiempo de ejecucion',
  tags:['sin tipo','escape hatch'] },

{ id:'ts-void', categoria:'typescript', termino:'void', traduccion:'vacio', resumen:'Indica que una funcion no devuelve un valor util.',
  explicacion:'Se usa como tipo de retorno de funciones que no producen un resultado (por ejemplo, funciones que solo hacen console.log o modifican algo por efecto secundario). A diferencia de "undefined", "void" se centra en la intencion de "no me importa lo que devuelva".',
  ejemplo:'function loguear(mensaje: string): void {\n  console.log(mensaje);\n}',
  tags:['sin retorno','funciones'] },

{ id:'ts-undefined', categoria:'typescript', termino:'undefined', traduccion:'indefinido', resumen:'Valor que indica que una variable no fue asignada.',
  explicacion:'Es tanto un valor como un tipo: representa una variable declarada pero sin valor asignado, o una propiedad que no existe en un objeto. Se combina frecuentemente con otros tipos usando union (por ejemplo "string | undefined") para propiedades opcionales.',
  ejemplo:'let nombre: string | undefined;\nconsole.log(nombre); // undefined',
  tags:['sin valor','opcional'] },

{ id:'ts-null', categoria:'typescript', termino:'null', traduccion:'nulo', resumen:'Valor que representa la ausencia intencional de un objeto.',
  explicacion:'Representa explicitamente "sin valor" cuando alguien lo asigno a proposito (a diferencia de "undefined" que suele ser la ausencia por defecto). Con "strictNullChecks" activado, hay que declarar explicitamente que una variable puede ser null.',
  ejemplo:'let usuarioActual: string | null = null;\n\nfunction iniciarSesion(nombre: string) {\n  usuarioActual = nombre;\n}',
  tags:['sin valor','nulo'] },

{ id:'ts-string', categoria:'typescript', termino:'string', traduccion:'cadena de texto', resumen:'Tipo primitivo para texto.',
  explicacion:'Representa cualquier cadena de texto, ya sea con comillas simples, dobles o template strings (backticks). Es uno de los tipos primitivos basicos de TypeScript, equivalente al de JavaScript pero verificado en tiempo de compilacion.',
  ejemplo:'let saludo: string = "Hola, mundo";',
  tags:['texto','primitivo'] },

{ id:'ts-number', categoria:'typescript', termino:'number', traduccion:'numero', resumen:'Tipo primitivo para valores numericos.',
  explicacion:'Representa cualquier numero, ya sea entero o decimal (TypeScript no distingue entre ambos, igual que JavaScript). Incluye tambien notaciones especiales como numeros en binario, octal o hexadecimal.',
  ejemplo:'let edad: number = 30;\nlet precio: number = 19.99;',
  tags:['entero','decimal','primitivo'] },

{ id:'ts-boolean', categoria:'typescript', termino:'boolean', traduccion:'booleano', resumen:'Tipo primitivo para verdadero o falso.',
  explicacion:'Solo puede tener dos valores posibles: true o false. Se usa comunmente en condiciones, banderas de estado y resultados de comparaciones.',
  ejemplo:'let estaActivo: boolean = true;',
  tags:['true','false','primitivo'] },

{ id:'ts-object', categoria:'typescript', termino:'object', traduccion:'objeto', resumen:'Tipo que representa cualquier valor no primitivo.',
  explicacion:'Representa cualquier valor que no sea un tipo primitivo (string, number, boolean, etc), es decir, objetos, arreglos y funciones. Rara vez se usa solo; normalmente se prefiere describir la forma exacta con una interfaz o un type.',
  ejemplo:'function imprimir(obj: object) {\n  console.log(JSON.stringify(obj));\n}\n\nimprimir({ nombre: "Ana" });',
  tags:['objetos'] },

{ id:'ts-tuple', categoria:'typescript', termino:'tupla (tuple)', traduccion:'tupla', resumen:'Arreglo de tamano fijo con tipos definidos por posicion.',
  explicacion:'Una tupla es un arreglo con una cantidad fija de elementos donde cada posicion tiene un tipo especifico. Es util para representar pares o combinaciones de valores donde el orden importa, como coordenadas o resultados con [valor, error].',
  ejemplo:'let coordenada: [number, number] = [10, 20];\nlet resultado: [boolean, string] = [true, "todo bien"];',
  tags:['arreglo fijo','pares'] },

{ id:'ts-union', categoria:'typescript', termino:'union types ( | )', traduccion:'tipos union', resumen:'Permite que un valor sea de uno entre varios tipos.',
  explicacion:'Con el simbolo "|" se combinan varios tipos posibles para una misma variable o parametro: el valor puede ser de cualquiera de ellos, pero no de otro. Es muy usado para representar estados variables o parametros flexibles.',
  ejemplo:'function formatear(id: number | string): string {\n  return `ID-${id}`;\n}\n\nformatear(5);\nformatear("abc");',
  tags:['o','alternativas'] },

{ id:'ts-intersection', categoria:'typescript', termino:'intersection types ( & )', traduccion:'tipos interseccion', resumen:'Combina varios tipos en uno solo que tiene todas sus propiedades.',
  explicacion:'Con el simbolo "&" se combinan dos o mas tipos en un tipo nuevo que exige cumplir con todos ellos al mismo tiempo. Se usa para "mezclar" varias formas de objeto en una sola.',
  ejemplo:'type ConNombre = { nombre: string };\ntype ConEdad = { edad: number };\n\ntype Persona = ConNombre & ConEdad;\n\nconst p: Persona = { nombre: "Ana", edad: 30 };',
  tags:['combinar','mezcla'] },

{ id:'ts-generics', categoria:'typescript', termino:'generics ( <T> )', traduccion:'genericos', resumen:'Permite escribir codigo reutilizable que funciona con distintos tipos.',
  explicacion:'Los genericos son "variables de tipo": permiten escribir funciones, clases o interfaces que trabajan con cualquier tipo, manteniendo la relacion entre las entradas y salidas. En vez de fijar un tipo concreto, se usa un parametro como T que se define al momento de usar la funcion o clase.',
  ejemplo:'function primero<T>(lista: T[]): T {\n  return lista[0];\n}\n\nconst numero = primero<number>([1, 2, 3]); // number\nconst texto = primero<string>(["a", "b"]); // string',
  tags:['reutilizable','parametro de tipo'] },

{ id:'ts-optional', categoria:'typescript', termino:'? (opcional)', traduccion:'opcional', resumen:'Marca una propiedad o parametro como no obligatorio.',
  explicacion:'El signo de interrogacion despues de un nombre de propiedad o parametro indica que ese valor puede no estar presente (sera undefined si no se provee). Se usa mucho en interfaces para campos que no siempre vienen y en parametros de funciones opcionales.',
  ejemplo:'interface Usuario {\n  nombre: string;\n  apodo?: string; // puede no existir\n}\n\nfunction saludar(nombre: string, saludo?: string) {\n  console.log((saludo ?? "Hola") + ", " + nombre);\n}',
  tags:['opcional','no obligatorio'] },

{ id:'ts-non-null', categoria:'typescript', termino:'! (aserción no-nula)', traduccion:'aserción no nula', resumen:'Le dice al compilador que un valor no es null ni undefined.',
  explicacion:'El signo de exclamacion despues de una expresion afirma "estoy seguro que esto no es null ni undefined", quitando esa posibilidad del tipo sin hacer ninguna verificacion real. Hay que usarlo con cuidado: si uno se equivoca, el error aparece recien en tiempo de ejecucion.',
  ejemplo:'function buscarElemento(id: string): HTMLElement | null {\n  return document.getElementById(id);\n}\n\nconst el = buscarElemento("titulo")!;\nel.textContent = "Hola";',
  tags:['non-null assertion','seguridad'] },

{ id:'ts-partial', categoria:'typescript', termino:'Partial<T>', traduccion:'parcial', resumen:'Convierte todas las propiedades de un tipo en opcionales.',
  explicacion:'Es un utility type que toma un tipo T y devuelve una version donde todas sus propiedades pasan a ser opcionales. Muy usado para representar actualizaciones parciales de un objeto, por ejemplo en un PATCH de una API.',
  ejemplo:'interface Usuario { id: number; nombre: string; email: string; }\n\nfunction actualizar(id: number, cambios: Partial<Usuario>) {\n  // cambios puede traer solo algunas propiedades\n}\n\nactualizar(1, { nombre: "Nuevo nombre" });',
  tags:['utility type','opcional'] },

{ id:'ts-required', categoria:'typescript', termino:'Required<T>', traduccion:'requerido', resumen:'Convierte todas las propiedades de un tipo en obligatorias.',
  explicacion:'Es lo opuesto a Partial: toma un tipo T y devuelve una version donde todas las propiedades opcionales pasan a ser obligatorias. Sirve para asegurarse de que un objeto este completo antes de usarlo.',
  ejemplo:'interface Config { host?: string; puerto?: number; }\n\nfunction iniciar(config: Required<Config>) {\n  console.log(config.host, config.puerto);\n}',
  tags:['utility type','obligatorio'] },

{ id:'ts-readonlyT', categoria:'typescript', termino:'Readonly<T>', traduccion:'solo lectura (tipo)', resumen:'Convierte todas las propiedades de un tipo en solo lectura.',
  explicacion:'Es un utility type que toma un tipo T y marca todas sus propiedades como "readonly", impidiendo que se reasignen despues de creado el objeto. Sirve para trabajar con datos inmutables.',
  ejemplo:'interface Punto { x: number; y: number; }\n\nconst p: Readonly<Punto> = { x: 1, y: 2 };\n// p.x = 5; -> Error',
  tags:['utility type','inmutable'] },

{ id:'ts-pick', categoria:'typescript', termino:'Pick<T, K>', traduccion:'elegir', resumen:'Crea un tipo con solo algunas propiedades de otro tipo.',
  explicacion:'Toma un tipo T y una lista de claves K, y produce un nuevo tipo que solo incluye esas propiedades. Es util para crear versiones reducidas de un tipo grande sin repetir la definicion.',
  ejemplo:'interface Usuario { id: number; nombre: string; email: string; password: string; }\n\ntype UsuarioPublico = Pick<Usuario, "id" | "nombre">;',
  tags:['utility type','subconjunto'] },

{ id:'ts-omit', categoria:'typescript', termino:'Omit<T, K>', traduccion:'omitir', resumen:'Crea un tipo excluyendo algunas propiedades de otro tipo.',
  explicacion:'Es lo opuesto a Pick: toma un tipo T y una lista de claves K, y produce un nuevo tipo con todas las propiedades excepto esas. Muy usado para ocultar campos sensibles, como una contrasena, al devolver datos al cliente.',
  ejemplo:'interface Usuario { id: number; nombre: string; password: string; }\n\ntype UsuarioSeguro = Omit<Usuario, "password">;',
  tags:['utility type','excluir'] },

{ id:'ts-record', categoria:'typescript', termino:'Record<K, T>', traduccion:'registro', resumen:'Crea un tipo objeto donde todas las claves K tienen valores de tipo T.',
  explicacion:'Construye un tipo de objeto (como un diccionario o mapa) donde se especifica el tipo de las claves y el tipo de los valores. Es una forma comoda de tipar objetos usados como colecciones clave-valor.',
  ejemplo:'type Inventario = Record<string, number>;\n\nconst stock: Inventario = {\n  manzanas: 10,\n  peras: 5,\n};',
  tags:['utility type','diccionario','mapa'] },

{ id:'ts-decorators', categoria:'typescript', termino:'@decorador', traduccion:'decorador', resumen:'Funcion especial que modifica una clase, metodo o propiedad.',
  explicacion:'Un decorador es una funcion que se coloca justo antes de una clase, metodo, propiedad o parametro con la sintaxis "@nombre" y permite anadir comportamiento extra o metadatos sin modificar el codigo original. Se usan mucho en frameworks como NestJS (por ejemplo @Controller, @Get, @Injectable).',
  ejemplo:'function Log(target: any, propertyKey: string) {\n  console.log("Se definio el metodo:", propertyKey);\n}\n\nclass Servicio {\n  @Log\n  ejecutar() {\n    console.log("Ejecutando...");\n  }\n}',
  tags:['metadatos','anotaciones','nestjs'] },

{ id:'ts-import-export', categoria:'typescript', termino:'import / export', traduccion:'importar / exportar', resumen:'Comparte codigo entre distintos archivos (modulos).',
  explicacion:'"export" hace que una funcion, clase, variable o tipo este disponible para otros archivos, e "import" trae ese codigo exportado para usarlo en el archivo actual. Es el sistema de modulos estandar de JavaScript/TypeScript (ES Modules).',
  ejemplo:'// archivo: matematica.ts\nexport function sumar(a: number, b: number) {\n  return a + b;\n}\n\n// archivo: app.ts\nimport { sumar } from "./matematica";\nconsole.log(sumar(2, 3));',
  tags:['modulos','esm'] },

{ id:'ts-constructor', categoria:'typescript', termino:'constructor', traduccion:'constructor', resumen:'Metodo especial que se ejecuta al crear un objeto con "new".',
  explicacion:'Es un metodo especial de una clase que se ejecuta automaticamente cuando se crea una instancia con "new". Se usa para inicializar las propiedades del objeto recibiendo parametros.',
  ejemplo:'class Punto {\n  x: number;\n  y: number;\n  constructor(x: number, y: number) {\n    this.x = x;\n    this.y = y;\n  }\n}\n\nconst p = new Punto(3, 4);',
  tags:['inicializar','clase'] },

{ id:'ts-this', categoria:'typescript', termino:'this', traduccion:'este / esta instancia', resumen:'Hace referencia al objeto actual dentro de una clase o funcion.',
  explicacion:'Dentro de un metodo de clase, "this" hace referencia a la instancia sobre la que se llamo el metodo, permitiendo acceder a sus propiedades y otros metodos. Su valor puede variar segun como se llame la funcion, por eso a veces se usan arrow functions para "fijarlo".',
  ejemplo:'class Contador {\n  valor = 0;\n\n  incrementar = () => {\n    this.valor++;\n  };\n}',
  tags:['contexto','instancia'] },

{ id:'ts-super', categoria:'typescript', termino:'super', traduccion:'superior / clase padre', resumen:'Llama al constructor o metodos de la clase padre.',
  explicacion:'Dentro de una clase que hereda de otra (con extends), "super" se usa para llamar al constructor de la clase padre (obligatorio antes de usar "this") o para invocar un metodo de la clase padre que fue sobrescrito.',
  ejemplo:'class Animal {\n  constructor(public nombre: string) {}\n}\n\nclass Perro extends Animal {\n  constructor(nombre: string) {\n    super(nombre); // llama al constructor de Animal\n  }\n}',
  tags:['herencia','clase padre'] },

{ id:'ts-arrow', categoria:'typescript', termino:'=> (arrow function)', traduccion:'funcion flecha', resumen:'Sintaxis corta para escribir funciones, sin su propio "this".',
  explicacion:'Es una forma abreviada de escribir funciones. A diferencia de las funciones tradicionales, las funciones flecha no tienen su propio "this": usan el "this" del contexto donde fueron definidas, lo cual es muy util dentro de clases y callbacks.',
  ejemplo:'const sumar = (a: number, b: number): number => a + b;\n\nconst numeros = [1, 2, 3];\nconst dobles = numeros.map((n) => n * 2);',
  tags:['funcion','lambda'] },

{ id:'ts-strict', categoria:'typescript', termino:'strict', traduccion:'estricto', resumen:'Opcion del compilador que activa todas las verificaciones de tipos mas rigurosas.',
  explicacion:'Es una configuracion en el archivo tsconfig.json que activa de una sola vez todas las comprobaciones estrictas del compilador (como strictNullChecks, noImplicitAny, entre otras). Se recomienda activarla siempre en proyectos nuevos para aprovechar al maximo la seguridad de tipos.',
  ejemplo:'// tsconfig.json\n{\n  "compilerOptions": {\n    "strict": true\n  }\n}',
  tags:['tsconfig','configuracion'] },

/* ---------------------------------------------------------------- */
/* NODE.JS                                                           */
/* ---------------------------------------------------------------- */
{ id:'node-require', categoria:'nodejs', termino:'require()', traduccion:'requerir', resumen:'Importa un modulo usando el sistema CommonJS.',
  explicacion:'Es la funcion que usa el sistema de modulos clasico de Node.js (CommonJS) para cargar otro archivo o una libreria instalada. Devuelve lo que ese modulo haya exportado con "module.exports".',
  ejemplo:'const fs = require("fs");\nconst miModulo = require("./mi-modulo");',
  tags:['commonjs','importar','modulos'] },

{ id:'node-module-exports', categoria:'nodejs', termino:'module.exports', traduccion:'exportaciones del modulo', resumen:'Define que parte del archivo estara disponible para otros modulos.',
  explicacion:'Es el objeto que un archivo de Node.js (en formato CommonJS) usa para exponer funciones, clases o valores hacia afuera. Lo que se asigne a "module.exports" es lo que recibira quien haga "require()" de ese archivo.',
  ejemplo:'// archivo: saludo.js\nfunction saludar(nombre) {\n  return "Hola, " + nombre;\n}\n\nmodule.exports = saludar;',
  tags:['commonjs','exportar'] },

{ id:'node-exports', categoria:'nodejs', termino:'exports', traduccion:'exportaciones', resumen:'Atajo para agregar propiedades a module.exports.',
  explicacion:'Es una referencia abreviada a "module.exports" que Node.js provee automaticamente en cada archivo. Sirve para ir agregando exportaciones una por una, pero si se reasigna directamente ("exports = algo") se rompe el enlace con module.exports.',
  ejemplo:'exports.saludar = function (nombre) {\n  return "Hola, " + nombre;\n};\n\nexports.despedir = function (nombre) {\n  return "Chau, " + nombre;\n};',
  tags:['commonjs','exportar'] },

{ id:'node-esm', categoria:'nodejs', termino:'import / export (ESM en Node)', traduccion:'modulos ES', resumen:'Sistema de modulos moderno, alternativo a CommonJS.',
  explicacion:'Node.js tambien soporta el sistema de modulos ES estandar de JavaScript (el mismo que usa TypeScript por defecto). Para activarlo hay que poner "type": "module" en el package.json o usar la extension .mjs. Permite usar import/export en vez de require/module.exports.',
  ejemplo:'// package.json: { "type": "module" }\n\n// matematica.js\nexport function sumar(a, b) { return a + b; }\n\n// app.js\nimport { sumar } from "./matematica.js";',
  tags:['esm','modulos'] },

{ id:'node-dirname', categoria:'nodejs', termino:'__dirname', traduccion:'directorio actual', resumen:'Ruta absoluta de la carpeta donde esta el archivo actual.',
  explicacion:'Es una variable global disponible en modulos CommonJS que contiene la ruta absoluta del directorio que contiene el archivo en ejecucion. Se usa mucho para construir rutas a otros archivos de forma segura, sin depender de desde donde se ejecuto el proceso.',
  ejemplo:'const path = require("path");\nconst rutaImagenes = path.join(__dirname, "public", "imagenes");',
  tags:['ruta','directorio'] },

{ id:'node-filename', categoria:'nodejs', termino:'__filename', traduccion:'nombre de archivo actual', resumen:'Ruta absoluta del archivo que se esta ejecutando.',
  explicacion:'Es una variable global disponible en modulos CommonJS que contiene la ruta absoluta completa (incluyendo el nombre del archivo) del modulo actual. Util para logging o para saber exactamente que archivo esta corriendo.',
  ejemplo:'console.log("Este archivo es:", __filename);',
  tags:['ruta','archivo'] },

{ id:'node-process', categoria:'nodejs', termino:'process', traduccion:'proceso', resumen:'Objeto global con informacion y control sobre el proceso de Node.js actual.',
  explicacion:'Es un objeto global que da acceso a informacion del proceso en ejecucion: variables de entorno, argumentos de linea de comandos, la posibilidad de terminar el proceso, escuchar senales del sistema operativo, entre otras cosas.',
  ejemplo:'console.log("PID del proceso:", process.pid);\nprocess.on("exit", () => console.log("El proceso va a terminar"));',
  tags:['proceso','sistema'] },

{ id:'node-process-env', categoria:'nodejs', termino:'process.env', traduccion:'variables de entorno', resumen:'Acceso a las variables de entorno del sistema.',
  explicacion:'Es un objeto que contiene todas las variables de entorno disponibles para el proceso, como configuraciones sensibles (claves de API, credenciales de base de datos) que no conviene escribir directamente en el codigo.',
  ejemplo:'const puerto = process.env.PORT || 3000;\nconst entorno = process.env.NODE_ENV;',
  tags:['configuracion','env','variables'] },

{ id:'node-process-argv', categoria:'nodejs', termino:'process.argv', traduccion:'argumentos del proceso', resumen:'Arreglo con los argumentos pasados al ejecutar el script.',
  explicacion:'Contiene los argumentos con los que se ejecuto el script desde la terminal. Las primeras dos posiciones son la ruta de Node y la ruta del archivo; a partir de la tercera estan los argumentos reales que paso el usuario.',
  ejemplo:'// node app.js hola mundo\nconsole.log(process.argv);\n// ["/usr/bin/node", "/ruta/app.js", "hola", "mundo"]',
  tags:['argumentos','cli'] },

{ id:'node-global', categoria:'nodejs', termino:'global', traduccion:'global', resumen:'Objeto global de Node.js, equivalente a "window" en el navegador.',
  explicacion:'Es el objeto raiz al que se puede acceder desde cualquier modulo sin necesidad de importarlo. Contiene funciones y variables globales de Node como setTimeout, console y process. Se recomienda evitar agregarle propiedades propias.',
  ejemplo:'global.miVariable = "disponible en todo el proceso";\nconsole.log(global.miVariable);',
  tags:['global','ambito'] },

{ id:'node-buffer', categoria:'nodejs', termino:'Buffer', traduccion:'buffer / memoria intermedia', resumen:'Estructura para manejar datos binarios en Node.js.',
  explicacion:'Un Buffer representa un bloque de memoria de tamano fijo para trabajar con datos binarios (por ejemplo, el contenido de un archivo o de una conexion de red) antes de que existiera un soporte nativo de binarios en JavaScript.',
  ejemplo:'const buf = Buffer.from("Hola mundo", "utf-8");\nconsole.log(buf); // <Buffer 48 6f 6c 61 ...>\nconsole.log(buf.toString()); // "Hola mundo"',
  tags:['binario','memoria'] },

{ id:'node-fs', categoria:'nodejs', termino:'fs (file system)', traduccion:'sistema de archivos', resumen:'Modulo nativo para leer y escribir archivos.',
  explicacion:'Es el modulo integrado de Node.js que permite interactuar con el sistema de archivos: leer, escribir, borrar, renombrar archivos y carpetas, tanto de forma sincrona como asincrona (incluyendo la variante con promesas, fs/promises).',
  ejemplo:'const fs = require("fs");\n\nfs.readFile("datos.txt", "utf-8", (error, contenido) => {\n  if (error) throw error;\n  console.log(contenido);\n});',
  tags:['archivos','io'] },

{ id:'node-path', categoria:'nodejs', termino:'path', traduccion:'ruta', resumen:'Modulo nativo para trabajar con rutas de archivos de forma segura.',
  explicacion:'Provee utilidades para construir, unir y analizar rutas de archivos sin preocuparse por las diferencias entre sistemas operativos (por ejemplo, barras "/" en Linux/Mac vs "\\" en Windows).',
  ejemplo:'const path = require("path");\n\nconst ruta = path.join("carpeta", "subcarpeta", "archivo.txt");\nconsole.log(path.extname(ruta)); // ".txt"',
  tags:['rutas','archivos'] },

{ id:'node-http', categoria:'nodejs', termino:'http', traduccion:'protocolo http', resumen:'Modulo nativo para crear servidores y clientes HTTP.',
  explicacion:'Es el modulo base que permite crear un servidor web sin necesidad de un framework, escuchando peticiones HTTP y enviando respuestas. Frameworks como Express se construyen por encima de este modulo.',
  ejemplo:'const http = require("http");\n\nconst servidor = http.createServer((req, res) => {\n  res.end("Hola desde Node.js");\n});\n\nservidor.listen(3000);',
  tags:['servidor','web'] },

{ id:'node-events', categoria:'nodejs', termino:'EventEmitter', traduccion:'emisor de eventos', resumen:'Clase base para manejar eventos personalizados.',
  explicacion:'Es una clase del modulo "events" que permite crear objetos capaces de emitir eventos con nombre y registrar funciones que reaccionen a esos eventos. Es la base del patron de eventos que usan muchos modulos de Node, como los streams y el propio servidor http.',
  ejemplo:'const { EventEmitter } = require("events");\n\nconst emisor = new EventEmitter();\n\nemisor.on("saludo", (nombre) => {\n  console.log("Hola, " + nombre);\n});\n\nemisor.emit("saludo", "Ana");',
  tags:['eventos','observador'] },

{ id:'node-stream', categoria:'nodejs', termino:'stream', traduccion:'flujo de datos', resumen:'Maneja datos grandes en partes (chunks), sin cargarlos todos en memoria.',
  explicacion:'Los streams permiten procesar datos (de un archivo, una red, etc) de a pedazos a medida que van llegando, en vez de esperar a tener todo el contenido cargado en memoria. Son fundamentales para trabajar con archivos grandes o datos en tiempo real de forma eficiente.',
  ejemplo:'const fs = require("fs");\n\nconst lector = fs.createReadStream("archivo-grande.txt");\nlector.on("data", (chunk) => {\n  console.log("Recibidos", chunk.length, "bytes");\n});',
  tags:['flujo','chunks','memoria'] },

{ id:'node-async-await', categoria:'nodejs', termino:'async / await', traduccion:'asincrono / esperar', resumen:'Sintaxis para trabajar con codigo asincrono como si fuera secuencial.',
  explicacion:'"async" marca una funcion como asincrona, haciendo que siempre devuelva una Promise. Dentro de esa funcion, "await" pausa la ejecucion hasta que otra Promise se resuelva, permitiendo escribir codigo asincrono con una estructura clara, similar a codigo sincrono, evitando el anidamiento de callbacks.',
  ejemplo:'async function obtenerUsuario(id) {\n  const respuesta = await fetch(`/api/usuarios/${id}`);\n  const datos = await respuesta.json();\n  return datos;\n}',
  tags:['asincrono','promesas'] },

{ id:'node-promise', categoria:'nodejs', termino:'Promise', traduccion:'promesa', resumen:'Objeto que representa un valor disponible ahora, en el futuro, o nunca.',
  explicacion:'Una Promise representa el resultado eventual de una operacion asincrona: puede terminar en exito (resolve) o en error (reject). Se maneja con .then()/.catch() o, de forma mas legible, con async/await.',
  ejemplo:'function esperar(ms) {\n  return new Promise((resolve) => {\n    setTimeout(resolve, ms);\n  });\n}\n\nesperar(1000).then(() => console.log("Paso un segundo"));',
  tags:['asincrono','then','catch'] },

{ id:'node-settimeout', categoria:'nodejs', termino:'setTimeout / setInterval', traduccion:'temporizador', resumen:'Ejecuta codigo despues de un tiempo, una vez o repetidamente.',
  explicacion:'"setTimeout" ejecuta una funcion una sola vez despues de un numero determinado de milisegundos. "setInterval" hace lo mismo pero de forma repetida, cada cierto intervalo de tiempo, hasta que se cancele con clearInterval.',
  ejemplo:'setTimeout(() => {\n  console.log("Paso 1 segundo");\n}, 1000);\n\nconst id = setInterval(() => {\n  console.log("Cada 2 segundos");\n}, 2000);\n\n// clearInterval(id); para detenerlo',
  tags:['temporizador','asincrono'] },

{ id:'node-callback', categoria:'nodejs', termino:'callback', traduccion:'funcion de retorno / de vuelta', resumen:'Funcion que se pasa como argumento para ejecutarse mas adelante.',
  explicacion:'Un callback es una funcion que se le entrega a otra funcion para que la ejecute en algun momento, generalmente cuando termina una operacion asincrona (como leer un archivo o hacer una consulta de red). Es el patron original de Node.js antes de que se popularizaran las Promises.',
  ejemplo:'function saludarDespues(nombre, callback) {\n  setTimeout(() => {\n    callback("Hola, " + nombre);\n  }, 1000);\n}\n\nsaludarDespues("Ana", (mensaje) => console.log(mensaje));',
  tags:['funcion','asincrono'] },

{ id:'node-npm', categoria:'nodejs', termino:'npm / package.json', traduccion:'gestor de paquetes / archivo de paquete', resumen:'Herramienta y archivo para instalar y administrar dependencias.',
  explicacion:'npm (Node Package Manager) es el gestor de paquetes de Node.js, usado para instalar librerias de terceros. El archivo package.json describe el proyecto: su nombre, version, dependencias y los scripts que se pueden ejecutar con "npm run". Este mismo manual usa pnpm como gestor de paquetes, una alternativa a npm mas rapida y eficiente en disco.',
  ejemplo:'{\n  "name": "mi-app",\n  "version": "1.0.0",\n  "scripts": {\n    "start": "node index.js"\n  },\n  "dependencies": {\n    "express": "^4.19.2"\n  }\n}',
  tags:['dependencias','paquetes','pnpm'] },

{ id:'node-child-process', categoria:'nodejs', termino:'child_process', traduccion:'proceso hijo', resumen:'Modulo para ejecutar comandos u otros programas desde Node.',
  explicacion:'Permite crear procesos hijos para ejecutar comandos del sistema operativo o scripts externos desde un programa de Node.js, y comunicarse con ellos a traves de su entrada y salida estandar.',
  ejemplo:'const { exec } = require("child_process");\n\nexec("node -v", (error, stdout) => {\n  console.log("Version de Node:", stdout);\n});',
  tags:['procesos','sistema'] },

{ id:'node-os', categoria:'nodejs', termino:'os', traduccion:'sistema operativo', resumen:'Modulo nativo con informacion del sistema operativo.',
  explicacion:'Provee metodos y propiedades para obtener informacion sobre el entorno del sistema operativo donde corre Node.js: memoria disponible, tipo de sistema, cantidad de procesadores, carpeta temporal, entre otros.',
  ejemplo:'const os = require("os");\n\nconsole.log("Plataforma:", os.platform());\nconsole.log("Memoria libre:", os.freemem());',
  tags:['sistema','informacion'] },

{ id:'node-util', categoria:'nodejs', termino:'util', traduccion:'utilidades', resumen:'Modulo nativo con funciones auxiliares variadas.',
  explicacion:'Contiene funciones de utilidad general para tareas comunes, como convertir una funcion basada en callbacks a una que devuelva Promises (util.promisify) o inspeccionar objetos para depuracion.',
  ejemplo:'const util = require("util");\nconst fs = require("fs");\n\nconst leerArchivo = util.promisify(fs.readFile);\n\nleerArchivo("datos.txt", "utf-8").then(console.log);',
  tags:['utilidades','promisify'] },

{ id:'node-try-catch', categoria:'nodejs', termino:'try / catch / throw', traduccion:'intentar / capturar / lanzar', resumen:'Estructura para manejar errores en tiempo de ejecucion.',
  explicacion:'"try" delimita un bloque de codigo que puede fallar, "catch" captura el error si algo sale mal dentro del try, y "throw" se usa para lanzar un error manualmente. Es la forma estandar de manejar excepciones en JavaScript y Node.js.',
  ejemplo:'try {\n  const datos = JSON.parse("esto no es json valido");\n} catch (error) {\n  console.error("Ocurrio un error:", error.message);\n}',
  tags:['errores','excepciones'] },

{ id:'node-console', categoria:'nodejs', termino:'console', traduccion:'consola', resumen:'Objeto global para imprimir mensajes en la terminal.',
  explicacion:'Provee metodos para escribir mensajes en la salida estandar (consola/terminal), muy usado para depurar. Incluye console.log para mensajes normales, console.error para errores y console.warn para advertencias, entre otros.',
  ejemplo:'console.log("Mensaje informativo");\nconsole.warn("Esto es una advertencia");\nconsole.error("Esto es un error");',
  tags:['debug','logging'] },

/* ---------------------------------------------------------------- */
/* EXPRESS                                                            */
/* ---------------------------------------------------------------- */
{ id:'express-express', categoria:'express', termino:'express()', traduccion:'crear aplicacion express', resumen:'Crea una nueva aplicacion (instancia) de Express.',
  explicacion:'Es la funcion principal del paquete "express" que, al ejecutarse, crea una aplicacion sobre la cual se configuran rutas, middlewares y el resto del comportamiento del servidor web.',
  ejemplo:'const express = require("express");\nconst app = express();\n\napp.get("/", (req, res) => {\n  res.send("Hola desde Express");\n});',
  tags:['aplicacion','instancia'] },

{ id:'express-listen', categoria:'express', termino:'app.listen()', traduccion:'escuchar', resumen:'Pone al servidor a escuchar peticiones en un puerto.',
  explicacion:'Arranca el servidor HTTP y lo deja escuchando conexiones entrantes en el puerto (y opcionalmente el host) indicado. Recibe un callback opcional que se ejecuta cuando el servidor ya esta listo.',
  ejemplo:'app.listen(3000, () => {\n  console.log("Servidor corriendo en el puerto 3000");\n});',
  tags:['servidor','puerto'] },

{ id:'express-get', categoria:'express', termino:'app.get()', traduccion:'obtener', resumen:'Define una ruta que responde a peticiones HTTP GET.',
  explicacion:'Registra un manejador para peticiones GET a una ruta especifica. Las peticiones GET normalmente se usan para consultar u obtener informacion, sin modificar datos en el servidor.',
  ejemplo:'app.get("/usuarios", (req, res) => {\n  res.json([{ id: 1, nombre: "Ana" }]);\n});',
  tags:['ruta','http','consultar'] },

{ id:'express-post', categoria:'express', termino:'app.post()', traduccion:'publicar / crear', resumen:'Define una ruta que responde a peticiones HTTP POST.',
  explicacion:'Registra un manejador para peticiones POST, normalmente usadas para crear un nuevo recurso enviando datos en el cuerpo (body) de la peticion, como un formulario o un JSON.',
  ejemplo:'app.post("/usuarios", (req, res) => {\n  const nuevoUsuario = req.body;\n  res.status(201).json(nuevoUsuario);\n});',
  tags:['ruta','http','crear'] },

{ id:'express-put', categoria:'express', termino:'app.put()', traduccion:'poner / actualizar', resumen:'Define una ruta que responde a peticiones HTTP PUT.',
  explicacion:'Registra un manejador para peticiones PUT, usadas convencionalmente para reemplazar por completo un recurso existente con los nuevos datos enviados.',
  ejemplo:'app.put("/usuarios/:id", (req, res) => {\n  const id = req.params.id;\n  res.json({ id, ...req.body });\n});',
  tags:['ruta','http','actualizar'] },

{ id:'express-delete', categoria:'express', termino:'app.delete()', traduccion:'eliminar', resumen:'Define una ruta que responde a peticiones HTTP DELETE.',
  explicacion:'Registra un manejador para peticiones DELETE, usadas convencionalmente para eliminar un recurso existente identificado, por ejemplo, por su id en la URL.',
  ejemplo:'app.delete("/usuarios/:id", (req, res) => {\n  const id = req.params.id;\n  res.status(204).send();\n});',
  tags:['ruta','http','borrar'] },

{ id:'express-use', categoria:'express', termino:'app.use()', traduccion:'usar', resumen:'Registra un middleware que se ejecuta en cada peticion (o en un prefijo de ruta).',
  explicacion:'Es la forma de "conectar" middlewares a la aplicacion: funciones que se ejecutan antes de llegar al manejador final de la ruta. Puede aplicarse a todas las rutas o restringirse a un prefijo especifico.',
  ejemplo:'app.use(express.json()); // parsea el body como JSON en todas las rutas\n\napp.use("/admin", (req, res, next) => {\n  console.log("Peticion al area de admin");\n  next();\n});',
  tags:['middleware','configuracion'] },

{ id:'express-router', categoria:'express', termino:'express.Router()', traduccion:'enrutador', resumen:'Crea un mini modulo de rutas que se puede montar en la app principal.',
  explicacion:'Permite agrupar rutas relacionadas en un archivo separado, como si fuera una "mini aplicacion" de Express, para despues conectarlas a la app principal con app.use(). Ayuda a mantener el codigo organizado en proyectos grandes.',
  ejemplo:'// archivo: rutas/usuarios.js\nconst express = require("express");\nconst router = express.Router();\n\nrouter.get("/", (req, res) => res.send("Lista de usuarios"));\n\nmodule.exports = router;\n\n// archivo: app.js\nconst rutasUsuarios = require("./rutas/usuarios");\napp.use("/usuarios", rutasUsuarios);',
  tags:['rutas','organizacion','modular'] },

{ id:'express-middleware', categoria:'express', termino:'middleware', traduccion:'intermediario', resumen:'Funcion que se ejecuta entre la peticion y la respuesta final.',
  explicacion:'Un middleware es una funcion con acceso a req, res y next que se ejecuta durante el ciclo de vida de una peticion, antes de llegar (o no) al manejador final. Se usa para autenticacion, logging, validacion, manejo de errores, y mucho mas. Puede modificar req/res o cortar la cadena respondiendo directamente.',
  ejemplo:'function logger(req, res, next) {\n  console.log(`${req.method} ${req.url}`);\n  next(); // pasa al siguiente middleware o ruta\n}\n\napp.use(logger);',
  tags:['funcion intermedia','pipeline'] },

{ id:'express-req', categoria:'express', termino:'req (Request)', traduccion:'peticion', resumen:'Objeto que representa la peticion HTTP entrante.',
  explicacion:'Contiene toda la informacion sobre la peticion que hizo el cliente: parametros de la URL (req.params), query strings (req.query), el cuerpo enviado (req.body), encabezados (req.headers), y mas.',
  ejemplo:'app.get("/saludo", (req, res) => {\n  console.log(req.method, req.url, req.headers["user-agent"]);\n  res.send("Hola");\n});',
  tags:['peticion','http'] },

{ id:'express-res', categoria:'express', termino:'res (Response)', traduccion:'respuesta', resumen:'Objeto que se usa para construir y enviar la respuesta HTTP.',
  explicacion:'Provee metodos para responder al cliente: enviar texto (res.send), JSON (res.json), definir el codigo de estado (res.status), redirigir (res.redirect), o enviar archivos, entre otros.',
  ejemplo:'app.get("/estado", (req, res) => {\n  res.status(200).json({ ok: true, mensaje: "Todo funciona" });\n});',
  tags:['respuesta','http'] },

{ id:'express-next', categoria:'express', termino:'next()', traduccion:'siguiente', resumen:'Funcion que pasa el control al siguiente middleware o ruta.',
  explicacion:'Se recibe como tercer parametro en un middleware y, al llamarla, indica que ese middleware termino su trabajo y Express debe continuar con el siguiente middleware o con el manejador de la ruta. Si no se llama, la peticion queda "colgada" sin respuesta.',
  ejemplo:'function verificarToken(req, res, next) {\n  if (!req.headers.authorization) {\n    return res.status(401).send("No autorizado");\n  }\n  next(); // continua con la siguiente funcion\n}',
  tags:['middleware','flujo'] },

{ id:'express-req-params', categoria:'express', termino:'req.params', traduccion:'parametros de ruta', resumen:'Valores capturados de la URL segun los ":nombre" definidos en la ruta.',
  explicacion:'Contiene los valores dinamicos que forman parte de la URL, definidos en la ruta con el prefijo ":" (por ejemplo "/usuarios/:id"). Es la forma de leer identificadores u otros segmentos variables directamente de la ruta.',
  ejemplo:'app.get("/usuarios/:id", (req, res) => {\n  const id = req.params.id;\n  res.send("Usuario con id: " + id);\n});',
  tags:['ruta','dinamico'] },

{ id:'express-req-query', categoria:'express', termino:'req.query', traduccion:'parametros de consulta', resumen:'Valores enviados en la URL despues del signo "?".',
  explicacion:'Contiene los parametros de query string de la URL (por ejemplo, "?pagina=2&orden=asc"), muy usados para filtros, paginacion y ordenamiento en peticiones GET.',
  ejemplo:'// GET /productos?categoria=libros&pagina=2\napp.get("/productos", (req, res) => {\n  const { categoria, pagina } = req.query;\n  res.send(`Categoria: ${categoria}, pagina: ${pagina}`);\n});',
  tags:['query string','filtros'] },

{ id:'express-req-body', categoria:'express', termino:'req.body', traduccion:'cuerpo de la peticion', resumen:'Datos enviados en el cuerpo de la peticion (por ejemplo, JSON de un formulario).',
  explicacion:'Contiene los datos enviados por el cliente en el cuerpo de la peticion, tipicamente en peticiones POST o PUT. Para que req.body funcione, primero hay que usar un middleware que lo interprete, como express.json() o express.urlencoded().',
  ejemplo:'app.use(express.json());\n\napp.post("/login", (req, res) => {\n  const { email, password } = req.body;\n  res.send("Recibido: " + email);\n});',
  tags:['formulario','json','datos'] },

{ id:'express-res-send', categoria:'express', termino:'res.send()', traduccion:'enviar', resumen:'Envia una respuesta al cliente (texto, HTML, buffer, etc).',
  explicacion:'Envia el cuerpo de la respuesta al cliente. Es flexible: puede recibir un string (se envia como texto/HTML), un objeto (se convierte automaticamente a JSON), o un Buffer, entre otros tipos.',
  ejemplo:'app.get("/", (req, res) => {\n  res.send("<h1>Bienvenido</h1>");\n});',
  tags:['respuesta','enviar'] },

{ id:'express-res-json', categoria:'express', termino:'res.json()', traduccion:'responder en json', resumen:'Envia una respuesta en formato JSON.',
  explicacion:'Convierte el objeto o arreglo recibido a formato JSON y lo envia como respuesta, configurando automaticamente el encabezado Content-Type como application/json. Es el metodo mas usado en APIs REST.',
  ejemplo:'app.get("/api/usuarios", (req, res) => {\n  res.json([{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Luis" }]);\n});',
  tags:['json','api','respuesta'] },

{ id:'express-res-status', categoria:'express', termino:'res.status()', traduccion:'estado de la respuesta', resumen:'Define el codigo de estado HTTP de la respuesta.',
  explicacion:'Establece el codigo de estado HTTP (200, 201, 400, 404, 500, etc) que se enviara junto con la respuesta. Se suele encadenar con otro metodo como .json() o .send() para completar la respuesta.',
  ejemplo:'app.get("/usuarios/:id", (req, res) => {\n  const usuario = null; // supongamos que no se encontro\n  if (!usuario) {\n    return res.status(404).json({ error: "Usuario no encontrado" });\n  }\n  res.json(usuario);\n});',
  tags:['codigo de estado','http'] },

{ id:'express-res-redirect', categoria:'express', termino:'res.redirect()', traduccion:'redirigir', resumen:'Redirige al cliente hacia otra URL.',
  explicacion:'Envia una respuesta de redireccion HTTP que hace que el navegador (o cliente) navegue automaticamente hacia otra URL, ya sea dentro del mismo sitio o hacia uno externo.',
  ejemplo:'app.get("/viejo-enlace", (req, res) => {\n  res.redirect("/nuevo-enlace");\n});',
  tags:['redireccion','navegacion'] },

{ id:'express-app-set', categoria:'express', termino:'app.set()', traduccion:'configurar', resumen:'Define una configuracion global de la aplicacion Express.',
  explicacion:'Permite configurar valores globales para la aplicacion, como el motor de plantillas a usar (view engine), la carpeta de vistas, o el numero de "proxies" confiables, entre otros ajustes internos de Express.',
  ejemplo:'app.set("view engine", "ejs");\napp.set("views", "./vistas");',
  tags:['configuracion','vistas'] },

{ id:'express-static', categoria:'express', termino:'express.static()', traduccion:'archivos estaticos', resumen:'Middleware que sirve archivos estaticos (imagenes, CSS, JS) desde una carpeta.',
  explicacion:'Es un middleware incorporado en Express que permite servir directamente archivos de una carpeta (por ejemplo, "public") como imagenes, hojas de estilo o scripts del lado del cliente, sin tener que escribir una ruta para cada archivo.',
  ejemplo:'app.use(express.static("public"));\n// ahora public/logo.png esta disponible en /logo.png',
  tags:['archivos','estaticos','public'] },

{ id:'express-error-middleware', categoria:'express', termino:'middleware de errores', traduccion:'manejador de errores', resumen:'Middleware especial con 4 parametros que captura errores de la aplicacion.',
  explicacion:'Es un middleware que recibe cuatro parametros en vez de tres (error, req, res, next) y que Express identifica automaticamente como manejador de errores. Se coloca al final de todas las rutas para capturar cualquier error que ocurra durante el procesamiento de una peticion.',
  ejemplo:'app.use((error, req, res, next) => {\n  console.error(error.stack);\n  res.status(500).json({ error: "Algo salio mal" });\n});',
  tags:['errores','manejo de errores'] },

{ id:'express-app-all', categoria:'express', termino:'app.all()', traduccion:'todos los metodos', resumen:'Define un manejador que responde a cualquier metodo HTTP en una ruta.',
  explicacion:'Registra una funcion que se ejecuta sin importar el metodo HTTP usado (GET, POST, PUT, DELETE, etc) para esa ruta especifica. Suele usarse para logging general o middlewares que aplican a todos los verbos de una ruta.',
  ejemplo:'app.all("/api/*", (req, res, next) => {\n  console.log("Peticion a la API:", req.method, req.url);\n  next();\n});',
  tags:['ruta','todos los metodos'] },

{ id:'express-route-params', categoria:'express', termino:':parametro (parametros de ruta)', traduccion:'segmento dinamico de ruta', resumen:'Marca un segmento de la URL como variable, capturable en req.params.',
  explicacion:'Al anteponer ":" a un segmento dentro de la definicion de una ruta, ese fragmento se vuelve dinamico: puede coincidir con cualquier valor y ese valor queda disponible dentro de req.params con ese mismo nombre.',
  ejemplo:'app.get("/usuarios/:id/pedidos/:pedidoId", (req, res) => {\n  const { id, pedidoId } = req.params;\n  res.send(`Usuario ${id}, pedido ${pedidoId}`);\n});',
  tags:['ruta dinamica','params'] },

{ id:'express-json-middleware', categoria:'express', termino:'express.json()', traduccion:'parseo de json', resumen:'Middleware incorporado que interpreta el cuerpo de la peticion como JSON.',
  explicacion:'Es un middleware incluido en Express que lee el cuerpo de las peticiones entrantes con Content-Type application/json y lo convierte en un objeto JavaScript disponible en req.body. Es imprescindible en cualquier API que reciba datos en formato JSON.',
  ejemplo:'app.use(express.json());\n\napp.post("/datos", (req, res) => {\n  console.log(req.body); // ya es un objeto JS\n  res.sendStatus(200);\n});',
  tags:['json','body parser'] },

{ id:'express-urlencoded', categoria:'express', termino:'express.urlencoded()', traduccion:'parseo de formularios', resumen:'Middleware incorporado que interpreta datos enviados por formularios HTML.',
  explicacion:'Interpreta el cuerpo de peticiones con Content-Type application/x-www-form-urlencoded (el formato tipico de un formulario HTML enviado sin JavaScript) y lo pone disponible en req.body.',
  ejemplo:'app.use(express.urlencoded({ extended: true }));\n\napp.post("/formulario", (req, res) => {\n  console.log(req.body.nombre);\n  res.send("Recibido");\n});',
  tags:['formularios','body parser'] },

{ id:'express-app-route', categoria:'express', termino:'app.route()', traduccion:'ruta encadenada', resumen:'Permite encadenar varios metodos HTTP para una misma ruta.',
  explicacion:'Devuelve una instancia sobre la que se pueden encadenar distintos manejadores de metodo HTTP (.get, .post, .put, etc.) para una misma ruta, evitando repetir la ruta en cada linea.',
  ejemplo:'app.route("/usuarios/:id")\n  .get((req, res) => res.send("Obtener usuario"))\n  .put((req, res) => res.send("Actualizar usuario"))\n  .delete((req, res) => res.send("Eliminar usuario"));',
  tags:['ruta','encadenar'] },

{ id:'express-cors', categoria:'express', termino:'CORS', traduccion:'intercambio de recursos entre origenes', resumen:'Mecanismo que controla que dominios pueden consumir tu API desde el navegador.',
  explicacion:'CORS (Cross-Origin Resource Sharing) es un mecanismo del navegador que restringe si un sitio web puede hacer peticiones a una API que vive en otro dominio. En Express se habilita normalmente con el paquete "cors" como middleware, indicando que origenes estan permitidos.',
  ejemplo:'const cors = require("cors");\n\napp.use(cors({ origin: "https://mi-sitio.com" }));',
  tags:['seguridad','origen cruzado'] },

{ id:'express-app-param', categoria:'express', termino:'app.param()', traduccion:'parametro de ruta (hook)', resumen:'Ejecuta logica especial cada vez que aparece un parametro de ruta determinado.',
  explicacion:'Registra una funcion que se dispara automaticamente cada vez que una ruta contiene un parametro con un nombre especifico, util para precargar datos (por ejemplo, buscar un usuario por su id) antes de que se ejecute el manejador final.',
  ejemplo:'app.param("id", (req, res, next, id) => {\n  console.log("Se recibio el parametro id:", id);\n  next();\n});\n\napp.get("/usuarios/:id", (req, res) => {\n  res.send("Usuario: " + req.params.id);\n});',
  tags:['parametro','hook'] },

/* ---------------------------------------------------------------- */
/* CLEAN ARCHITECTURE                                                */
/* ---------------------------------------------------------------- */
{ id:'ca-clean-architecture', categoria:'clean-architecture', termino:'Clean Architecture', traduccion:'arquitectura limpia', resumen:'Forma de organizar el codigo en capas independientes del framework y la base de datos.',
  explicacion:'Propuesta por Robert C. Martin ("Uncle Bob"), organiza el sistema en capas concentricas: dominio, aplicacion, infraestructura y presentacion. La regla principal es que las capas internas (reglas de negocio) no dependen de las externas (framework web, base de datos), sino al reves. Esto permite cambiar Express por otro framework, o la base de datos, sin tocar la logica de negocio.',
  ejemplo:'src/\n  domain/          <- entidades y contratos (el nucleo)\n  application/     <- casos de uso (orquestan el negocio)\n  infrastructure/  <- implementaciones concretas (DB, servicios)\n  interfaces/       <- controladores y rutas (HTTP)\n  main/             <- arranque y conexion de todo',
  tags:['arquitectura','capas','uncle bob'] },

{ id:'ca-capa-dominio', categoria:'clean-architecture', termino:'capa de dominio', traduccion:'domain layer', resumen:'El nucleo del sistema: entidades y reglas de negocio puras.',
  explicacion:'Es la capa mas interna y la mas importante: contiene las entidades (los conceptos centrales del negocio, como Usuario o Tarea) y los contratos de repositorio. No depende de ninguna otra capa, ni de Express, ni de una base de datos: es codigo TypeScript puro que representa las reglas del negocio.',
  ejemplo:'// domain/entities/User.ts\nexport class User {\n  constructor(\n    public readonly id: string,\n    public readonly email: string,\n    public readonly passwordHash: string,\n  ) {}\n}',
  tags:['dominio','nucleo','entidades'] },

{ id:'ca-capa-aplicacion', categoria:'clean-architecture', termino:'capa de aplicación', traduccion:'application layer', resumen:'Contiene los casos de uso que orquestan la logica de negocio.',
  explicacion:'Es la capa que coordina el trabajo: define "que hace" el sistema (registrar un usuario, crear una tarea) usando las entidades del dominio y los contratos de repositorio, sin saber como se implementan realmente (no sabe si los datos estan en Postgres, MongoDB o memoria).',
  ejemplo:'// application/use-cases/CreateTaskUseCase.ts\nexport class CreateTaskUseCase {\n  constructor(private taskRepository: ITaskRepository) {}\n\n  async execute(titulo: string, usuarioId: string) {\n    const tarea = new Task(crypto.randomUUID(), titulo, false, usuarioId);\n    await this.taskRepository.save(tarea);\n    return tarea;\n  }\n}',
  tags:['casos de uso','orquestacion'] },

{ id:'ca-capa-infraestructura', categoria:'clean-architecture', termino:'capa de infraestructura', traduccion:'infrastructure layer', resumen:'Implementaciones concretas de los contratos: base de datos, servicios externos.',
  explicacion:'Aqui viven los detalles tecnicos: la implementacion real de los repositorios (por ejemplo, guardando en una base de datos o en memoria), el hasheo de contrasenas, la generacion de tokens JWT, el envio de emails, etc. Esta capa depende del dominio (implementa sus contratos), pero el dominio nunca depende de ella.',
  ejemplo:'// infrastructure/repositories/InMemoryTaskRepository.ts\nexport class InMemoryTaskRepository implements ITaskRepository {\n  private tareas: Task[] = [];\n\n  async save(tarea: Task): Promise<void> {\n    this.tareas.push(tarea);\n  }\n}',
  tags:['infraestructura','implementacion','detalles'] },

{ id:'ca-capa-presentacion', categoria:'clean-architecture', termino:'capa de presentación', traduccion:'presentation / interfaces layer', resumen:'Punto de entrada: controladores, rutas y adaptadores HTTP.',
  explicacion:'Tambien llamada capa de interfaces o adaptadores. Es la que traduce el mundo exterior (una peticion HTTP de Express) hacia el lenguaje que entienden los casos de uso, y traduce la respuesta de vuelta a JSON. Aqui viven los controladores, las rutas y los middlewares.',
  ejemplo:'// interfaces/controllers/TaskController.ts\nexport class TaskController {\n  constructor(private createTask: CreateTaskUseCase) {}\n\n  crear = async (req: Request, res: Response) => {\n    const tarea = await this.createTask.execute(req.body.titulo, req.userId);\n    res.status(201).json(tarea);\n  };\n}',
  tags:['controladores','http','adaptadores'] },

{ id:'ca-entidad', categoria:'clean-architecture', termino:'entidad', traduccion:'entity', resumen:'Objeto que representa un concepto central del negocio, con identidad propia.',
  explicacion:'Una entidad modela algo que le importa al negocio (un Usuario, una Tarea, un Pedido) y encapsula sus reglas basicas. Se distingue por tener una identidad (normalmente un id) que persiste aunque cambien sus datos. Vive en la capa de dominio y no sabe nada de bases de datos ni de HTTP.',
  ejemplo:'export class Task {\n  constructor(\n    public readonly id: string,\n    public titulo: string,\n    public completada: boolean,\n    public readonly usuarioId: string,\n  ) {}\n\n  completar() {\n    this.completada = true;\n  }\n}',
  tags:['dominio','modelo de negocio'] },

{ id:'ca-caso-de-uso', categoria:'clean-architecture', termino:'caso de uso', traduccion:'use case', resumen:'Una accion concreta que el sistema puede realizar, con su logica de negocio.',
  explicacion:'Un caso de uso representa una accion que un usuario (o el sistema) quiere lograr: "Registrar un usuario", "Iniciar sesion", "Crear una tarea". Cada caso de uso es una clase (o funcion) con un metodo execute() que recibe los datos necesarios, aplica las reglas de negocio y usa los repositorios a traves de sus contratos.',
  ejemplo:'export class LoginUserUseCase {\n  constructor(\n    private userRepository: IUserRepository,\n    private passwordHasher: IPasswordHasher,\n    private tokenService: ITokenService,\n  ) {}\n\n  async execute(email: string, password: string) {\n    const usuario = await this.userRepository.findByEmail(email);\n    if (!usuario) throw new Error("Credenciales invalidas");\n\n    const esValida = await this.passwordHasher.compare(password, usuario.passwordHash);\n    if (!esValida) throw new Error("Credenciales invalidas");\n\n    return this.tokenService.generate({ userId: usuario.id });\n  }\n}',
  tags:['logica de negocio','application'] },

{ id:'ca-repositorio', categoria:'clean-architecture', termino:'repositorio', traduccion:'repository', resumen:'Patron que abstrae el acceso a los datos, sin importar donde se guardan.',
  explicacion:'Un repositorio es la puerta de entrada para guardar y consultar entidades, ocultando los detalles de como y donde se persisten (una base de datos SQL, MongoDB, un archivo, memoria). El resto del sistema solo conoce su contrato (interfaz), nunca la implementacion concreta.',
  ejemplo:'// El caso de uso solo conoce esto:\ninterface ITaskRepository {\n  save(tarea: Task): Promise<void>;\n  findById(id: string): Promise<Task | null>;\n}\n\n// La implementacion real puede cambiar sin afectar al caso de uso',
  tags:['acceso a datos','persistencia'] },

{ id:'ca-contrato', categoria:'clean-architecture', termino:'contrato / interfaz', traduccion:'contract / port', resumen:'Interfaz que define que puede hacer algo, sin decir como lo hace.',
  explicacion:'En Clean Architecture, un contrato (tambien llamado "puerto") es una interfaz de TypeScript que declara los metodos que debe cumplir una implementacion, por ejemplo un repositorio o un servicio de hasheo. El dominio y la aplicacion dependen solo del contrato; la infraestructura provee la implementacion concreta. Esto es lo que permite intercambiar piezas sin romper el resto del sistema.',
  ejemplo:'export interface IUserRepository {\n  save(usuario: User): Promise<void>;\n  findByEmail(email: string): Promise<User | null>;\n}\n\n// InMemoryUserRepository, PostgresUserRepository, etc. "cumplen" este contrato',
  tags:['interfaz','puerto','abstraccion'] },

{ id:'ca-regla-dependencia', categoria:'clean-architecture', termino:'regla de dependencia', traduccion:'dependency rule', resumen:'Las capas internas nunca dependen de las externas.',
  explicacion:'Es la regla central de Clean Architecture: el codigo fuente solo puede apuntar hacia adentro. El dominio no importa nada de infraestructura ni de Express; la aplicacion no importa nada de la capa de presentacion. Las flechas de dependencia siempre apuntan hacia el nucleo (dominio).',
  ejemplo:'Presentacion -> Aplicacion -> Dominio  <- Infraestructura\n\n// La infraestructura "apunta hacia" el dominio (implementa sus contratos),\n// pero el dominio jamas importa codigo de infraestructura.',
  tags:['principio','arquitectura'] },

{ id:'ca-inversion-dependencias', categoria:'clean-architecture', termino:'inversión de dependencias', traduccion:'dependency inversion principle (DIP)', resumen:'Los modulos de alto nivel no dependen de los de bajo nivel; ambos dependen de abstracciones.',
  explicacion:'Es la "D" de los principios SOLID. En vez de que un caso de uso dependa directamente de, por ejemplo, una clase que usa Postgres, depende de una interfaz (IUserRepository). Quien implementa esa interfaz (Postgres, memoria, MongoDB) depende de la interfaz tambien, pero el caso de uso nunca sabe cual implementacion se esta usando.',
  ejemplo:'class RegisterUserUseCase {\n  // Depende de la abstraccion, no de una clase concreta:\n  constructor(private userRepository: IUserRepository) {}\n}',
  tags:['solid','dip','abstraccion'] },

{ id:'ca-inyeccion-dependencias', categoria:'clean-architecture', termino:'inyección de dependencias', traduccion:'dependency injection (DI)', resumen:'Tecnica para "entregarle" a una clase lo que necesita, en vez de que ella lo cree.',
  explicacion:'En lugar de que un caso de uso cree su propio repositorio con "new PostgresUserRepository()", ese repositorio se le pasa (se le "inyecta") desde afuera, normalmente por el constructor. Esto hace que las clases sean faciles de probar (se les puede inyectar una version falsa/mock) y de reemplazar.',
  ejemplo:'// La inyeccion ocurre en el punto de composicion (main/server.ts):\nconst userRepository = new InMemoryUserRepository();\nconst registerUser = new RegisterUserUseCase(userRepository); // <- inyectado aqui',
  tags:['di','constructor','testing'] },

{ id:'ca-composition-root', categoria:'clean-architecture', termino:'composition root', traduccion:'raíz de composición', resumen:'El unico lugar donde se "arma" toda la aplicacion, conectando cada pieza.',
  explicacion:'Es el punto de entrada del programa (normalmente main/server.ts) donde se instancian los repositorios, servicios, casos de uso y controladores, y se conectan entre si mediante inyeccion de dependencias. Es el unico archivo que "conoce" todas las capas al mismo tiempo.',
  ejemplo:'// main/server.ts\nconst userRepository = new InMemoryUserRepository();\nconst passwordHasher = new BcryptPasswordHasher();\nconst tokenService = new JwtTokenService();\n\nconst loginUseCase = new LoginUserUseCase(userRepository, passwordHasher, tokenService);\nconst authController = new AuthController(loginUseCase);',
  tags:['bootstrap','main','arranque'] },

{ id:'ca-controlador', categoria:'clean-architecture', termino:'controlador', traduccion:'controller', resumen:'Traduce una peticion HTTP en una llamada a un caso de uso.',
  explicacion:'El controlador vive en la capa de presentacion: recibe el objeto Request de Express, extrae los datos necesarios (body, params, headers), llama al caso de uso correspondiente y transforma su resultado (o su error) en una respuesta HTTP con el codigo de estado adecuado. No contiene logica de negocio.',
  ejemplo:'export class AuthController {\n  constructor(private loginUseCase: LoginUserUseCase) {}\n\n  login = async (req: Request, res: Response) => {\n    try {\n      const token = await this.loginUseCase.execute(req.body.email, req.body.password);\n      res.json({ token });\n    } catch (error: any) {\n      res.status(401).json({ error: error.message });\n    }\n  };\n}',
  tags:['http','presentacion'] },

{ id:'ca-servidor', categoria:'clean-architecture', termino:'servidor', traduccion:'server', resumen:'El proceso que escucha peticiones HTTP y las conecta con los controladores.',
  explicacion:'Es la pieza de infraestructura (normalmente construida con Express) que arranca el proceso, define las rutas y las conecta con los controladores. En Clean Architecture, el servidor es un "detalle" reemplazable: se podria cambiar Express por Fastify sin tocar el dominio ni los casos de uso.',
  ejemplo:'// main/server.ts\nconst app = express();\napp.use(express.json());\napp.use("/auth", authRoutes);\napp.use("/tasks", authMiddleware, taskRoutes);\n\napp.listen(3000, () => console.log("API corriendo en el puerto 3000"));',
  tags:['express','http','infraestructura'] },

{ id:'ca-dto', categoria:'clean-architecture', termino:'DTO', traduccion:'objeto de transferencia de datos', resumen:'Objeto simple que define la forma de los datos que entran o salen de una capa.',
  explicacion:'Un DTO (Data Transfer Object) es una estructura de datos "plana", sin comportamiento, que se usa para mover informacion entre capas (por ejemplo, entre el controlador y el caso de uso, o en la respuesta de la API). Ayuda a no exponer directamente las entidades del dominio hacia afuera.',
  ejemplo:'export interface RegisterUserDTO {\n  email: string;\n  password: string;\n}\n\nexport interface UserResponseDTO {\n  id: string;\n  email: string;\n  // nunca se incluye el passwordHash en la respuesta\n}',
  tags:['transferencia de datos','contrato de datos'] },

{ id:'ca-mapper', categoria:'clean-architecture', termino:'mapper', traduccion:'mapeador', resumen:'Funcion o clase que convierte datos de una forma a otra entre capas.',
  explicacion:'Se usa para transformar, por ejemplo, una entidad de dominio en un DTO de respuesta (ocultando campos sensibles como la contrasena), o un registro de base de datos en una entidad del dominio. Mantiene cada capa con su propia representacion de los datos.',
  ejemplo:'export function toUserResponseDTO(usuario: User): UserResponseDTO {\n  return { id: usuario.id, email: usuario.email };\n}',
  tags:['transformacion','dto'] },

{ id:'ca-servicio-dominio', categoria:'clean-architecture', termino:'servicio de dominio', traduccion:'domain service', resumen:'Logica de negocio que no pertenece naturalmente a una sola entidad.',
  explicacion:'Cuando una regla de negocio involucra a varias entidades o no encaja de forma natural dentro de una sola clase, se modela como un servicio de dominio: una funcion o clase que sigue viviendo en la capa de dominio (sin depender de infraestructura) pero que no es en si misma una entidad.',
  ejemplo:'// Ejemplo: calcular si un usuario puede tener mas tareas activas\nexport class PoliticaDeTareas {\n  static puedeCrearMasTareas(tareasActivas: number): boolean {\n    return tareasActivas < 20;\n  }\n}',
  tags:['dominio','reglas de negocio'] },

{ id:'ca-logica-negocio', categoria:'clean-architecture', termino:'lógica de negocio', traduccion:'business logic', resumen:'Las reglas que hacen que la aplicacion resuelva el problema real del negocio.',
  explicacion:'Es el conjunto de reglas y decisiones que le dan sentido a la aplicacion mas alla de la tecnologia: por ejemplo, "un email no puede registrarse dos veces" o "una tarea no se puede completar si ya esta eliminada". En Clean Architecture, esta logica vive en las entidades y los casos de uso, nunca en los controladores ni en la base de datos.',
  ejemplo:'class RegisterUserUseCase {\n  async execute(email: string, password: string) {\n    const existente = await this.userRepository.findByEmail(email);\n    if (existente) {\n      throw new Error("El email ya esta registrado"); // <- regla de negocio\n    }\n    // ...\n  }\n}',
  tags:['reglas','dominio'] },

{ id:'ca-puerto-adaptador', categoria:'clean-architecture', termino:'puerto y adaptador', traduccion:'ports and adapters (hexagonal)', resumen:'Otro nombre para el mismo principio: contratos (puertos) e implementaciones (adaptadores).',
  explicacion:'Clean Architecture comparte su idea central con la Arquitectura Hexagonal (Ports and Adapters). El "puerto" es el contrato/interfaz que define lo que el nucleo necesita (por ejemplo, guardar un usuario); el "adaptador" es la implementacion concreta que conecta ese puerto con una tecnologia real (Postgres, un servicio de email, etc).',
  ejemplo:'// Puerto (contrato)\ninterface INotificador { enviar(mensaje: string): Promise<void>; }\n\n// Adaptador (implementacion concreta)\nclass NotificadorPorEmail implements INotificador {\n  async enviar(mensaje: string) { /* usa un servicio de email real */ }\n}',
  tags:['hexagonal','puertos','adaptadores'] },

{ id:'ca-value-object', categoria:'clean-architecture', termino:'value object', traduccion:'objeto de valor', resumen:'Objeto inmutable que se define por su valor, no por una identidad.',
  explicacion:'A diferencia de una entidad (que tiene un id), un value object se compara por su contenido: dos value objects con los mismos valores son iguales. Se usa para modelar conceptos como un Email, un Dinero o una Direccion, encapsulando sus reglas de validacion.',
  ejemplo:'export class Email {\n  private constructor(public readonly valor: string) {}\n\n  static crear(valor: string): Email {\n    if (!valor.includes("@")) throw new Error("Email invalido");\n    return new Email(valor);\n  }\n}',
  tags:['inmutable','dominio'] },

{ id:'ca-agregado', categoria:'clean-architecture', termino:'agregado', traduccion:'aggregate', resumen:'Grupo de entidades y value objects que se tratan como una sola unidad.',
  explicacion:'Un agregado agrupa varias entidades relacionadas bajo una "entidad raiz" que controla los cambios y garantiza que las reglas de negocio se cumplan de forma consistente. Por ejemplo, un Pedido (raiz) junto con sus Lineas de pedido forman un agregado: nunca se modifica una linea sin pasar por el pedido.',
  ejemplo:'class Pedido {\n  private lineas: LineaPedido[] = [];\n\n  agregarLinea(producto: string, cantidad: number) {\n    if (cantidad <= 0) throw new Error("Cantidad invalida");\n    this.lineas.push(new LineaPedido(producto, cantidad));\n  }\n}',
  tags:['ddd','consistencia'] },

{ id:'ca-middleware-autenticacion', categoria:'clean-architecture', termino:'middleware de autenticación', traduccion:'authentication middleware', resumen:'Verifica la identidad del usuario antes de dejarlo pasar a una ruta protegida.',
  explicacion:'En una API con login, este middleware revisa el token (por ejemplo un JWT) enviado en el encabezado Authorization, lo valida y, si es correcto, agrega el id del usuario a la peticion para que los controladores lo usen. Si el token falta o es invalido, corta la peticion con un error 401.',
  ejemplo:'export function authMiddleware(req: Request, res: Response, next: NextFunction) {\n  const header = req.headers.authorization;\n  if (!header) return res.status(401).json({ error: "No autenticado" });\n\n  try {\n    const payload = jwt.verify(header.replace("Bearer ", ""), process.env.JWT_SECRET!);\n    (req as any).userId = (payload as any).userId;\n    next();\n  } catch {\n    res.status(401).json({ error: "Token invalido" });\n  }\n}',
  tags:['jwt','seguridad','middleware'] },

{ id:'ca-autenticacion', categoria:'clean-architecture', termino:'autenticación', traduccion:'authentication', resumen:'Verificar quien es el usuario (login).',
  explicacion:'Es el proceso de confirmar la identidad de alguien, tipicamente con un email y contrasena. Si las credenciales son correctas, el sistema entrega una prueba de identidad (por ejemplo, un token JWT) que el cliente usara en las siguientes peticiones.',
  ejemplo:'POST /auth/login\n{ "email": "ana@mail.com", "password": "1234" }\n\n// respuesta:\n{ "token": "eyJhbGciOiJIUzI1NiIs..." }',
  tags:['login','identidad'] },

{ id:'ca-autorizacion', categoria:'clean-architecture', termino:'autorización', traduccion:'authorization', resumen:'Verificar si un usuario ya autenticado tiene permiso para hacer algo.',
  explicacion:'Distinta de la autenticacion: una vez que se sabe quien es el usuario, la autorizacion decide que puede hacer. Por ejemplo, que un usuario solo pueda editar sus propias tareas y no las de otros usuarios.',
  ejemplo:'async execute(tareaId: string, usuarioId: string) {\n  const tarea = await this.taskRepository.findById(tareaId);\n  if (tarea.usuarioId !== usuarioId) {\n    throw new Error("No autorizado para modificar esta tarea");\n  }\n}',
  tags:['permisos','seguridad'] },

{ id:'ca-jwt', categoria:'clean-architecture', termino:'JWT', traduccion:'JSON Web Token', resumen:'Token firmado que representa una sesion de usuario sin necesidad de guardarla en el servidor.',
  explicacion:'Un JWT es una cadena de texto firmada digitalmente que contiene datos (como el id del usuario) y una firma que garantiza que no fue modificada. El servidor lo genera al iniciar sesion y el cliente lo reenvia en cada peticion (usualmente en el encabezado Authorization) para demostrar que esta autenticado, sin que el servidor tenga que guardar la sesion en memoria.',
  ejemplo:'import jwt from "jsonwebtoken";\n\nconst token = jwt.sign({ userId: usuario.id }, process.env.JWT_SECRET!, {\n  expiresIn: "1h",\n});',
  tags:['token','sesion','seguridad'] },

{ id:'ca-hash-password', categoria:'clean-architecture', termino:'hash de contraseña', traduccion:'password hashing', resumen:'Convierte una contrasena en un valor irreversible para no guardarla en texto plano.',
  explicacion:'Nunca se debe guardar una contrasena tal cual la escribe el usuario. En su lugar, se aplica una funcion de hash (como bcrypt) que la transforma en un valor irreversible. Al iniciar sesion, se compara el hash de la contrasena ingresada con el hash guardado, sin nunca "desencriptar" nada.',
  ejemplo:'import bcrypt from "bcrypt";\n\nconst hash = await bcrypt.hash("miContrasena123", 10);\nconst esValida = await bcrypt.compare("miContrasena123", hash); // true',
  tags:['bcrypt','seguridad','contrasena'] },

{ id:'ca-validacion', categoria:'clean-architecture', termino:'validación de datos', traduccion:'data validation', resumen:'Comprobar que los datos que entran a la aplicacion cumplen el formato esperado.',
  explicacion:'Antes de ejecutar un caso de uso, conviene validar que los datos recibidos (por ejemplo, en el body de una peticion) tengan el formato correcto: campos requeridos, tipos, longitudes. Suele hacerse en la capa de presentacion (con librerias como zod) para no ensuciar los casos de uso con validaciones de formato.',
  ejemplo:'import { z } from "zod";\n\nconst RegisterSchema = z.object({\n  email: z.string().email(),\n  password: z.string().min(6),\n});\n\nconst datos = RegisterSchema.parse(req.body);',
  tags:['zod','formato','entrada'] },

{ id:'ca-manejo-errores', categoria:'clean-architecture', termino:'manejo de errores', traduccion:'error handling', resumen:'Estrategia para representar y comunicar fallas de negocio de forma consistente.',
  explicacion:'En Clean Architecture, conviene definir clases de error propias (por ejemplo, NotFoundError, ValidationError) que los casos de uso lanzan cuando algo no cumple una regla de negocio. El controlador o un middleware de errores central se encarga de traducir esos errores a codigos de estado HTTP apropiados (404, 400, 401, etc).',
  ejemplo:'export class NotFoundError extends Error {}\n\n// en el controlador:\ncatch (error) {\n  if (error instanceof NotFoundError) return res.status(404).json({ error: error.message });\n  res.status(500).json({ error: "Error interno" });\n}',
  tags:['excepciones','errores personalizados'] },

{ id:'ca-endpoint', categoria:'clean-architecture', termino:'endpoint', traduccion:'punto de acceso', resumen:'Una combinacion de metodo HTTP y ruta que expone una funcionalidad de la API.',
  explicacion:'Un endpoint es la puerta de entrada concreta a una funcionalidad: por ejemplo, "POST /auth/login" o "GET /tasks". Cada endpoint suele mapear a un metodo de un controlador, que a su vez llama a un caso de uso.',
  ejemplo:'POST   /auth/register\nPOST   /auth/login\nGET    /tasks\nPOST   /tasks\nPUT    /tasks/:id\nDELETE /tasks/:id',
  tags:['api rest','ruta'] },

{ id:'ca-api-rest', categoria:'clean-architecture', termino:'API REST', traduccion:'interfaz de programacion basada en REST', resumen:'Estilo de diseño de APIs basado en recursos y verbos HTTP.',
  explicacion:'REST (Representational State Transfer) es un estilo arquitectonico donde cada recurso (usuarios, tareas) tiene una URL propia, y las acciones sobre ese recurso se expresan con los verbos HTTP estandar: GET para leer, POST para crear, PUT/PATCH para actualizar, DELETE para eliminar. Las respuestas suelen ser JSON y usan codigos de estado HTTP para indicar el resultado.',
  ejemplo:'GET    /tasks        -> lista de tareas\nGET    /tasks/:id    -> una tarea especifica\nPOST   /tasks        -> crear una tarea\nPUT    /tasks/:id    -> actualizar una tarea\nDELETE /tasks/:id    -> eliminar una tarea',
  tags:['rest','http','recursos'] },

];
