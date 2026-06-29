
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model RuleLibrary
 * 
 */
export type RuleLibrary = $Result.DefaultSelection<Prisma.$RuleLibraryPayload>
/**
 * Model TravelTask
 * 
 */
export type TravelTask = $Result.DefaultSelection<Prisma.$TravelTaskPayload>
/**
 * Model TravelTaskLog
 * 
 */
export type TravelTaskLog = $Result.DefaultSelection<Prisma.$TravelTaskLogPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more RuleLibraries
 * const ruleLibraries = await prisma.ruleLibrary.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more RuleLibraries
   * const ruleLibraries = await prisma.ruleLibrary.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.ruleLibrary`: Exposes CRUD operations for the **RuleLibrary** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RuleLibraries
    * const ruleLibraries = await prisma.ruleLibrary.findMany()
    * ```
    */
  get ruleLibrary(): Prisma.RuleLibraryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.travelTask`: Exposes CRUD operations for the **TravelTask** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TravelTasks
    * const travelTasks = await prisma.travelTask.findMany()
    * ```
    */
  get travelTask(): Prisma.TravelTaskDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.travelTaskLog`: Exposes CRUD operations for the **TravelTaskLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TravelTaskLogs
    * const travelTaskLogs = await prisma.travelTaskLog.findMany()
    * ```
    */
  get travelTaskLog(): Prisma.TravelTaskLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    RuleLibrary: 'RuleLibrary',
    TravelTask: 'TravelTask',
    TravelTaskLog: 'TravelTaskLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "ruleLibrary" | "travelTask" | "travelTaskLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      RuleLibrary: {
        payload: Prisma.$RuleLibraryPayload<ExtArgs>
        fields: Prisma.RuleLibraryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RuleLibraryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RuleLibraryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          findFirst: {
            args: Prisma.RuleLibraryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RuleLibraryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          findMany: {
            args: Prisma.RuleLibraryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>[]
          }
          create: {
            args: Prisma.RuleLibraryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          createMany: {
            args: Prisma.RuleLibraryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RuleLibraryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>[]
          }
          delete: {
            args: Prisma.RuleLibraryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          update: {
            args: Prisma.RuleLibraryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          deleteMany: {
            args: Prisma.RuleLibraryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RuleLibraryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RuleLibraryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>[]
          }
          upsert: {
            args: Prisma.RuleLibraryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RuleLibraryPayload>
          }
          aggregate: {
            args: Prisma.RuleLibraryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRuleLibrary>
          }
          groupBy: {
            args: Prisma.RuleLibraryGroupByArgs<ExtArgs>
            result: $Utils.Optional<RuleLibraryGroupByOutputType>[]
          }
          count: {
            args: Prisma.RuleLibraryCountArgs<ExtArgs>
            result: $Utils.Optional<RuleLibraryCountAggregateOutputType> | number
          }
        }
      }
      TravelTask: {
        payload: Prisma.$TravelTaskPayload<ExtArgs>
        fields: Prisma.TravelTaskFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TravelTaskFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TravelTaskFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          findFirst: {
            args: Prisma.TravelTaskFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TravelTaskFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          findMany: {
            args: Prisma.TravelTaskFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>[]
          }
          create: {
            args: Prisma.TravelTaskCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          createMany: {
            args: Prisma.TravelTaskCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TravelTaskCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>[]
          }
          delete: {
            args: Prisma.TravelTaskDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          update: {
            args: Prisma.TravelTaskUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          deleteMany: {
            args: Prisma.TravelTaskDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TravelTaskUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TravelTaskUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>[]
          }
          upsert: {
            args: Prisma.TravelTaskUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskPayload>
          }
          aggregate: {
            args: Prisma.TravelTaskAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTravelTask>
          }
          groupBy: {
            args: Prisma.TravelTaskGroupByArgs<ExtArgs>
            result: $Utils.Optional<TravelTaskGroupByOutputType>[]
          }
          count: {
            args: Prisma.TravelTaskCountArgs<ExtArgs>
            result: $Utils.Optional<TravelTaskCountAggregateOutputType> | number
          }
        }
      }
      TravelTaskLog: {
        payload: Prisma.$TravelTaskLogPayload<ExtArgs>
        fields: Prisma.TravelTaskLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TravelTaskLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TravelTaskLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          findFirst: {
            args: Prisma.TravelTaskLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TravelTaskLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          findMany: {
            args: Prisma.TravelTaskLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>[]
          }
          create: {
            args: Prisma.TravelTaskLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          createMany: {
            args: Prisma.TravelTaskLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TravelTaskLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>[]
          }
          delete: {
            args: Prisma.TravelTaskLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          update: {
            args: Prisma.TravelTaskLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          deleteMany: {
            args: Prisma.TravelTaskLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TravelTaskLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TravelTaskLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>[]
          }
          upsert: {
            args: Prisma.TravelTaskLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TravelTaskLogPayload>
          }
          aggregate: {
            args: Prisma.TravelTaskLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTravelTaskLog>
          }
          groupBy: {
            args: Prisma.TravelTaskLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<TravelTaskLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.TravelTaskLogCountArgs<ExtArgs>
            result: $Utils.Optional<TravelTaskLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    ruleLibrary?: RuleLibraryOmit
    travelTask?: TravelTaskOmit
    travelTaskLog?: TravelTaskLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type TravelTaskCountOutputType
   */

  export type TravelTaskCountOutputType = {
    logs: number
  }

  export type TravelTaskCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | TravelTaskCountOutputTypeCountLogsArgs
  }

  // Custom InputTypes
  /**
   * TravelTaskCountOutputType without action
   */
  export type TravelTaskCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskCountOutputType
     */
    select?: TravelTaskCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TravelTaskCountOutputType without action
   */
  export type TravelTaskCountOutputTypeCountLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TravelTaskLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model RuleLibrary
   */

  export type AggregateRuleLibrary = {
    _count: RuleLibraryCountAggregateOutputType | null
    _min: RuleLibraryMinAggregateOutputType | null
    _max: RuleLibraryMaxAggregateOutputType | null
  }

  export type RuleLibraryMinAggregateOutputType = {
    id: string | null
    key: string | null
    rule: string | null
    explain: string | null
    createdAt: Date | null
  }

  export type RuleLibraryMaxAggregateOutputType = {
    id: string | null
    key: string | null
    rule: string | null
    explain: string | null
    createdAt: Date | null
  }

  export type RuleLibraryCountAggregateOutputType = {
    id: number
    key: number
    rule: number
    explain: number
    createdAt: number
    _all: number
  }


  export type RuleLibraryMinAggregateInputType = {
    id?: true
    key?: true
    rule?: true
    explain?: true
    createdAt?: true
  }

  export type RuleLibraryMaxAggregateInputType = {
    id?: true
    key?: true
    rule?: true
    explain?: true
    createdAt?: true
  }

  export type RuleLibraryCountAggregateInputType = {
    id?: true
    key?: true
    rule?: true
    explain?: true
    createdAt?: true
    _all?: true
  }

  export type RuleLibraryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RuleLibrary to aggregate.
     */
    where?: RuleLibraryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuleLibraries to fetch.
     */
    orderBy?: RuleLibraryOrderByWithRelationInput | RuleLibraryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RuleLibraryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuleLibraries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuleLibraries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RuleLibraries
    **/
    _count?: true | RuleLibraryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RuleLibraryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RuleLibraryMaxAggregateInputType
  }

  export type GetRuleLibraryAggregateType<T extends RuleLibraryAggregateArgs> = {
        [P in keyof T & keyof AggregateRuleLibrary]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRuleLibrary[P]>
      : GetScalarType<T[P], AggregateRuleLibrary[P]>
  }




  export type RuleLibraryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RuleLibraryWhereInput
    orderBy?: RuleLibraryOrderByWithAggregationInput | RuleLibraryOrderByWithAggregationInput[]
    by: RuleLibraryScalarFieldEnum[] | RuleLibraryScalarFieldEnum
    having?: RuleLibraryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RuleLibraryCountAggregateInputType | true
    _min?: RuleLibraryMinAggregateInputType
    _max?: RuleLibraryMaxAggregateInputType
  }

  export type RuleLibraryGroupByOutputType = {
    id: string
    key: string
    rule: string
    explain: string
    createdAt: Date
    _count: RuleLibraryCountAggregateOutputType | null
    _min: RuleLibraryMinAggregateOutputType | null
    _max: RuleLibraryMaxAggregateOutputType | null
  }

  type GetRuleLibraryGroupByPayload<T extends RuleLibraryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RuleLibraryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RuleLibraryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RuleLibraryGroupByOutputType[P]>
            : GetScalarType<T[P], RuleLibraryGroupByOutputType[P]>
        }
      >
    >


  export type RuleLibrarySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    rule?: boolean
    explain?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["ruleLibrary"]>

  export type RuleLibrarySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    rule?: boolean
    explain?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["ruleLibrary"]>

  export type RuleLibrarySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    rule?: boolean
    explain?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["ruleLibrary"]>

  export type RuleLibrarySelectScalar = {
    id?: boolean
    key?: boolean
    rule?: boolean
    explain?: boolean
    createdAt?: boolean
  }

  export type RuleLibraryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "key" | "rule" | "explain" | "createdAt", ExtArgs["result"]["ruleLibrary"]>

  export type $RuleLibraryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RuleLibrary"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      key: string
      rule: string
      explain: string
      createdAt: Date
    }, ExtArgs["result"]["ruleLibrary"]>
    composites: {}
  }

  type RuleLibraryGetPayload<S extends boolean | null | undefined | RuleLibraryDefaultArgs> = $Result.GetResult<Prisma.$RuleLibraryPayload, S>

  type RuleLibraryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RuleLibraryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RuleLibraryCountAggregateInputType | true
    }

  export interface RuleLibraryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RuleLibrary'], meta: { name: 'RuleLibrary' } }
    /**
     * Find zero or one RuleLibrary that matches the filter.
     * @param {RuleLibraryFindUniqueArgs} args - Arguments to find a RuleLibrary
     * @example
     * // Get one RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RuleLibraryFindUniqueArgs>(args: SelectSubset<T, RuleLibraryFindUniqueArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RuleLibrary that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RuleLibraryFindUniqueOrThrowArgs} args - Arguments to find a RuleLibrary
     * @example
     * // Get one RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RuleLibraryFindUniqueOrThrowArgs>(args: SelectSubset<T, RuleLibraryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RuleLibrary that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryFindFirstArgs} args - Arguments to find a RuleLibrary
     * @example
     * // Get one RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RuleLibraryFindFirstArgs>(args?: SelectSubset<T, RuleLibraryFindFirstArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RuleLibrary that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryFindFirstOrThrowArgs} args - Arguments to find a RuleLibrary
     * @example
     * // Get one RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RuleLibraryFindFirstOrThrowArgs>(args?: SelectSubset<T, RuleLibraryFindFirstOrThrowArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RuleLibraries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RuleLibraries
     * const ruleLibraries = await prisma.ruleLibrary.findMany()
     * 
     * // Get first 10 RuleLibraries
     * const ruleLibraries = await prisma.ruleLibrary.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ruleLibraryWithIdOnly = await prisma.ruleLibrary.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RuleLibraryFindManyArgs>(args?: SelectSubset<T, RuleLibraryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RuleLibrary.
     * @param {RuleLibraryCreateArgs} args - Arguments to create a RuleLibrary.
     * @example
     * // Create one RuleLibrary
     * const RuleLibrary = await prisma.ruleLibrary.create({
     *   data: {
     *     // ... data to create a RuleLibrary
     *   }
     * })
     * 
     */
    create<T extends RuleLibraryCreateArgs>(args: SelectSubset<T, RuleLibraryCreateArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RuleLibraries.
     * @param {RuleLibraryCreateManyArgs} args - Arguments to create many RuleLibraries.
     * @example
     * // Create many RuleLibraries
     * const ruleLibrary = await prisma.ruleLibrary.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RuleLibraryCreateManyArgs>(args?: SelectSubset<T, RuleLibraryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RuleLibraries and returns the data saved in the database.
     * @param {RuleLibraryCreateManyAndReturnArgs} args - Arguments to create many RuleLibraries.
     * @example
     * // Create many RuleLibraries
     * const ruleLibrary = await prisma.ruleLibrary.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RuleLibraries and only return the `id`
     * const ruleLibraryWithIdOnly = await prisma.ruleLibrary.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RuleLibraryCreateManyAndReturnArgs>(args?: SelectSubset<T, RuleLibraryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RuleLibrary.
     * @param {RuleLibraryDeleteArgs} args - Arguments to delete one RuleLibrary.
     * @example
     * // Delete one RuleLibrary
     * const RuleLibrary = await prisma.ruleLibrary.delete({
     *   where: {
     *     // ... filter to delete one RuleLibrary
     *   }
     * })
     * 
     */
    delete<T extends RuleLibraryDeleteArgs>(args: SelectSubset<T, RuleLibraryDeleteArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RuleLibrary.
     * @param {RuleLibraryUpdateArgs} args - Arguments to update one RuleLibrary.
     * @example
     * // Update one RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RuleLibraryUpdateArgs>(args: SelectSubset<T, RuleLibraryUpdateArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RuleLibraries.
     * @param {RuleLibraryDeleteManyArgs} args - Arguments to filter RuleLibraries to delete.
     * @example
     * // Delete a few RuleLibraries
     * const { count } = await prisma.ruleLibrary.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RuleLibraryDeleteManyArgs>(args?: SelectSubset<T, RuleLibraryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RuleLibraries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RuleLibraries
     * const ruleLibrary = await prisma.ruleLibrary.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RuleLibraryUpdateManyArgs>(args: SelectSubset<T, RuleLibraryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RuleLibraries and returns the data updated in the database.
     * @param {RuleLibraryUpdateManyAndReturnArgs} args - Arguments to update many RuleLibraries.
     * @example
     * // Update many RuleLibraries
     * const ruleLibrary = await prisma.ruleLibrary.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RuleLibraries and only return the `id`
     * const ruleLibraryWithIdOnly = await prisma.ruleLibrary.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RuleLibraryUpdateManyAndReturnArgs>(args: SelectSubset<T, RuleLibraryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RuleLibrary.
     * @param {RuleLibraryUpsertArgs} args - Arguments to update or create a RuleLibrary.
     * @example
     * // Update or create a RuleLibrary
     * const ruleLibrary = await prisma.ruleLibrary.upsert({
     *   create: {
     *     // ... data to create a RuleLibrary
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RuleLibrary we want to update
     *   }
     * })
     */
    upsert<T extends RuleLibraryUpsertArgs>(args: SelectSubset<T, RuleLibraryUpsertArgs<ExtArgs>>): Prisma__RuleLibraryClient<$Result.GetResult<Prisma.$RuleLibraryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RuleLibraries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryCountArgs} args - Arguments to filter RuleLibraries to count.
     * @example
     * // Count the number of RuleLibraries
     * const count = await prisma.ruleLibrary.count({
     *   where: {
     *     // ... the filter for the RuleLibraries we want to count
     *   }
     * })
    **/
    count<T extends RuleLibraryCountArgs>(
      args?: Subset<T, RuleLibraryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RuleLibraryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RuleLibrary.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RuleLibraryAggregateArgs>(args: Subset<T, RuleLibraryAggregateArgs>): Prisma.PrismaPromise<GetRuleLibraryAggregateType<T>>

    /**
     * Group by RuleLibrary.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RuleLibraryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RuleLibraryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RuleLibraryGroupByArgs['orderBy'] }
        : { orderBy?: RuleLibraryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RuleLibraryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRuleLibraryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RuleLibrary model
   */
  readonly fields: RuleLibraryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RuleLibrary.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RuleLibraryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RuleLibrary model
   */
  interface RuleLibraryFieldRefs {
    readonly id: FieldRef<"RuleLibrary", 'String'>
    readonly key: FieldRef<"RuleLibrary", 'String'>
    readonly rule: FieldRef<"RuleLibrary", 'String'>
    readonly explain: FieldRef<"RuleLibrary", 'String'>
    readonly createdAt: FieldRef<"RuleLibrary", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RuleLibrary findUnique
   */
  export type RuleLibraryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter, which RuleLibrary to fetch.
     */
    where: RuleLibraryWhereUniqueInput
  }

  /**
   * RuleLibrary findUniqueOrThrow
   */
  export type RuleLibraryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter, which RuleLibrary to fetch.
     */
    where: RuleLibraryWhereUniqueInput
  }

  /**
   * RuleLibrary findFirst
   */
  export type RuleLibraryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter, which RuleLibrary to fetch.
     */
    where?: RuleLibraryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuleLibraries to fetch.
     */
    orderBy?: RuleLibraryOrderByWithRelationInput | RuleLibraryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RuleLibraries.
     */
    cursor?: RuleLibraryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuleLibraries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuleLibraries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RuleLibraries.
     */
    distinct?: RuleLibraryScalarFieldEnum | RuleLibraryScalarFieldEnum[]
  }

  /**
   * RuleLibrary findFirstOrThrow
   */
  export type RuleLibraryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter, which RuleLibrary to fetch.
     */
    where?: RuleLibraryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuleLibraries to fetch.
     */
    orderBy?: RuleLibraryOrderByWithRelationInput | RuleLibraryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RuleLibraries.
     */
    cursor?: RuleLibraryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuleLibraries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuleLibraries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RuleLibraries.
     */
    distinct?: RuleLibraryScalarFieldEnum | RuleLibraryScalarFieldEnum[]
  }

  /**
   * RuleLibrary findMany
   */
  export type RuleLibraryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter, which RuleLibraries to fetch.
     */
    where?: RuleLibraryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RuleLibraries to fetch.
     */
    orderBy?: RuleLibraryOrderByWithRelationInput | RuleLibraryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RuleLibraries.
     */
    cursor?: RuleLibraryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RuleLibraries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RuleLibraries.
     */
    skip?: number
    distinct?: RuleLibraryScalarFieldEnum | RuleLibraryScalarFieldEnum[]
  }

  /**
   * RuleLibrary create
   */
  export type RuleLibraryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * The data needed to create a RuleLibrary.
     */
    data: XOR<RuleLibraryCreateInput, RuleLibraryUncheckedCreateInput>
  }

  /**
   * RuleLibrary createMany
   */
  export type RuleLibraryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RuleLibraries.
     */
    data: RuleLibraryCreateManyInput | RuleLibraryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RuleLibrary createManyAndReturn
   */
  export type RuleLibraryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * The data used to create many RuleLibraries.
     */
    data: RuleLibraryCreateManyInput | RuleLibraryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RuleLibrary update
   */
  export type RuleLibraryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * The data needed to update a RuleLibrary.
     */
    data: XOR<RuleLibraryUpdateInput, RuleLibraryUncheckedUpdateInput>
    /**
     * Choose, which RuleLibrary to update.
     */
    where: RuleLibraryWhereUniqueInput
  }

  /**
   * RuleLibrary updateMany
   */
  export type RuleLibraryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RuleLibraries.
     */
    data: XOR<RuleLibraryUpdateManyMutationInput, RuleLibraryUncheckedUpdateManyInput>
    /**
     * Filter which RuleLibraries to update
     */
    where?: RuleLibraryWhereInput
    /**
     * Limit how many RuleLibraries to update.
     */
    limit?: number
  }

  /**
   * RuleLibrary updateManyAndReturn
   */
  export type RuleLibraryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * The data used to update RuleLibraries.
     */
    data: XOR<RuleLibraryUpdateManyMutationInput, RuleLibraryUncheckedUpdateManyInput>
    /**
     * Filter which RuleLibraries to update
     */
    where?: RuleLibraryWhereInput
    /**
     * Limit how many RuleLibraries to update.
     */
    limit?: number
  }

  /**
   * RuleLibrary upsert
   */
  export type RuleLibraryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * The filter to search for the RuleLibrary to update in case it exists.
     */
    where: RuleLibraryWhereUniqueInput
    /**
     * In case the RuleLibrary found by the `where` argument doesn't exist, create a new RuleLibrary with this data.
     */
    create: XOR<RuleLibraryCreateInput, RuleLibraryUncheckedCreateInput>
    /**
     * In case the RuleLibrary was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RuleLibraryUpdateInput, RuleLibraryUncheckedUpdateInput>
  }

  /**
   * RuleLibrary delete
   */
  export type RuleLibraryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
    /**
     * Filter which RuleLibrary to delete.
     */
    where: RuleLibraryWhereUniqueInput
  }

  /**
   * RuleLibrary deleteMany
   */
  export type RuleLibraryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RuleLibraries to delete
     */
    where?: RuleLibraryWhereInput
    /**
     * Limit how many RuleLibraries to delete.
     */
    limit?: number
  }

  /**
   * RuleLibrary without action
   */
  export type RuleLibraryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RuleLibrary
     */
    select?: RuleLibrarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the RuleLibrary
     */
    omit?: RuleLibraryOmit<ExtArgs> | null
  }


  /**
   * Model TravelTask
   */

  export type AggregateTravelTask = {
    _count: TravelTaskCountAggregateOutputType | null
    _min: TravelTaskMinAggregateOutputType | null
    _max: TravelTaskMaxAggregateOutputType | null
  }

  export type TravelTaskMinAggregateOutputType = {
    id: string | null
    userInput: string | null
    status: string | null
    destination: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TravelTaskMaxAggregateOutputType = {
    id: string | null
    userInput: string | null
    status: string | null
    destination: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TravelTaskCountAggregateOutputType = {
    id: number
    userInput: number
    status: number
    destination: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TravelTaskMinAggregateInputType = {
    id?: true
    userInput?: true
    status?: true
    destination?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TravelTaskMaxAggregateInputType = {
    id?: true
    userInput?: true
    status?: true
    destination?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TravelTaskCountAggregateInputType = {
    id?: true
    userInput?: true
    status?: true
    destination?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TravelTaskAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TravelTask to aggregate.
     */
    where?: TravelTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTasks to fetch.
     */
    orderBy?: TravelTaskOrderByWithRelationInput | TravelTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TravelTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TravelTasks
    **/
    _count?: true | TravelTaskCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TravelTaskMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TravelTaskMaxAggregateInputType
  }

  export type GetTravelTaskAggregateType<T extends TravelTaskAggregateArgs> = {
        [P in keyof T & keyof AggregateTravelTask]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTravelTask[P]>
      : GetScalarType<T[P], AggregateTravelTask[P]>
  }




  export type TravelTaskGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TravelTaskWhereInput
    orderBy?: TravelTaskOrderByWithAggregationInput | TravelTaskOrderByWithAggregationInput[]
    by: TravelTaskScalarFieldEnum[] | TravelTaskScalarFieldEnum
    having?: TravelTaskScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TravelTaskCountAggregateInputType | true
    _min?: TravelTaskMinAggregateInputType
    _max?: TravelTaskMaxAggregateInputType
  }

  export type TravelTaskGroupByOutputType = {
    id: string
    userInput: string
    status: string
    destination: string | null
    createdAt: Date
    updatedAt: Date
    _count: TravelTaskCountAggregateOutputType | null
    _min: TravelTaskMinAggregateOutputType | null
    _max: TravelTaskMaxAggregateOutputType | null
  }

  type GetTravelTaskGroupByPayload<T extends TravelTaskGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TravelTaskGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TravelTaskGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TravelTaskGroupByOutputType[P]>
            : GetScalarType<T[P], TravelTaskGroupByOutputType[P]>
        }
      >
    >


  export type TravelTaskSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userInput?: boolean
    status?: boolean
    destination?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    logs?: boolean | TravelTask$logsArgs<ExtArgs>
    _count?: boolean | TravelTaskCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["travelTask"]>

  export type TravelTaskSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userInput?: boolean
    status?: boolean
    destination?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["travelTask"]>

  export type TravelTaskSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userInput?: boolean
    status?: boolean
    destination?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["travelTask"]>

  export type TravelTaskSelectScalar = {
    id?: boolean
    userInput?: boolean
    status?: boolean
    destination?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TravelTaskOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userInput" | "status" | "destination" | "createdAt" | "updatedAt", ExtArgs["result"]["travelTask"]>
  export type TravelTaskInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | TravelTask$logsArgs<ExtArgs>
    _count?: boolean | TravelTaskCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TravelTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TravelTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TravelTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TravelTask"
    objects: {
      logs: Prisma.$TravelTaskLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userInput: string
      status: string
      destination: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["travelTask"]>
    composites: {}
  }

  type TravelTaskGetPayload<S extends boolean | null | undefined | TravelTaskDefaultArgs> = $Result.GetResult<Prisma.$TravelTaskPayload, S>

  type TravelTaskCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TravelTaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TravelTaskCountAggregateInputType | true
    }

  export interface TravelTaskDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TravelTask'], meta: { name: 'TravelTask' } }
    /**
     * Find zero or one TravelTask that matches the filter.
     * @param {TravelTaskFindUniqueArgs} args - Arguments to find a TravelTask
     * @example
     * // Get one TravelTask
     * const travelTask = await prisma.travelTask.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TravelTaskFindUniqueArgs>(args: SelectSubset<T, TravelTaskFindUniqueArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TravelTask that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TravelTaskFindUniqueOrThrowArgs} args - Arguments to find a TravelTask
     * @example
     * // Get one TravelTask
     * const travelTask = await prisma.travelTask.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TravelTaskFindUniqueOrThrowArgs>(args: SelectSubset<T, TravelTaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TravelTask that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskFindFirstArgs} args - Arguments to find a TravelTask
     * @example
     * // Get one TravelTask
     * const travelTask = await prisma.travelTask.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TravelTaskFindFirstArgs>(args?: SelectSubset<T, TravelTaskFindFirstArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TravelTask that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskFindFirstOrThrowArgs} args - Arguments to find a TravelTask
     * @example
     * // Get one TravelTask
     * const travelTask = await prisma.travelTask.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TravelTaskFindFirstOrThrowArgs>(args?: SelectSubset<T, TravelTaskFindFirstOrThrowArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TravelTasks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TravelTasks
     * const travelTasks = await prisma.travelTask.findMany()
     * 
     * // Get first 10 TravelTasks
     * const travelTasks = await prisma.travelTask.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const travelTaskWithIdOnly = await prisma.travelTask.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TravelTaskFindManyArgs>(args?: SelectSubset<T, TravelTaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TravelTask.
     * @param {TravelTaskCreateArgs} args - Arguments to create a TravelTask.
     * @example
     * // Create one TravelTask
     * const TravelTask = await prisma.travelTask.create({
     *   data: {
     *     // ... data to create a TravelTask
     *   }
     * })
     * 
     */
    create<T extends TravelTaskCreateArgs>(args: SelectSubset<T, TravelTaskCreateArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TravelTasks.
     * @param {TravelTaskCreateManyArgs} args - Arguments to create many TravelTasks.
     * @example
     * // Create many TravelTasks
     * const travelTask = await prisma.travelTask.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TravelTaskCreateManyArgs>(args?: SelectSubset<T, TravelTaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TravelTasks and returns the data saved in the database.
     * @param {TravelTaskCreateManyAndReturnArgs} args - Arguments to create many TravelTasks.
     * @example
     * // Create many TravelTasks
     * const travelTask = await prisma.travelTask.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TravelTasks and only return the `id`
     * const travelTaskWithIdOnly = await prisma.travelTask.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TravelTaskCreateManyAndReturnArgs>(args?: SelectSubset<T, TravelTaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TravelTask.
     * @param {TravelTaskDeleteArgs} args - Arguments to delete one TravelTask.
     * @example
     * // Delete one TravelTask
     * const TravelTask = await prisma.travelTask.delete({
     *   where: {
     *     // ... filter to delete one TravelTask
     *   }
     * })
     * 
     */
    delete<T extends TravelTaskDeleteArgs>(args: SelectSubset<T, TravelTaskDeleteArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TravelTask.
     * @param {TravelTaskUpdateArgs} args - Arguments to update one TravelTask.
     * @example
     * // Update one TravelTask
     * const travelTask = await prisma.travelTask.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TravelTaskUpdateArgs>(args: SelectSubset<T, TravelTaskUpdateArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TravelTasks.
     * @param {TravelTaskDeleteManyArgs} args - Arguments to filter TravelTasks to delete.
     * @example
     * // Delete a few TravelTasks
     * const { count } = await prisma.travelTask.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TravelTaskDeleteManyArgs>(args?: SelectSubset<T, TravelTaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TravelTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TravelTasks
     * const travelTask = await prisma.travelTask.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TravelTaskUpdateManyArgs>(args: SelectSubset<T, TravelTaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TravelTasks and returns the data updated in the database.
     * @param {TravelTaskUpdateManyAndReturnArgs} args - Arguments to update many TravelTasks.
     * @example
     * // Update many TravelTasks
     * const travelTask = await prisma.travelTask.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TravelTasks and only return the `id`
     * const travelTaskWithIdOnly = await prisma.travelTask.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TravelTaskUpdateManyAndReturnArgs>(args: SelectSubset<T, TravelTaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TravelTask.
     * @param {TravelTaskUpsertArgs} args - Arguments to update or create a TravelTask.
     * @example
     * // Update or create a TravelTask
     * const travelTask = await prisma.travelTask.upsert({
     *   create: {
     *     // ... data to create a TravelTask
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TravelTask we want to update
     *   }
     * })
     */
    upsert<T extends TravelTaskUpsertArgs>(args: SelectSubset<T, TravelTaskUpsertArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TravelTasks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskCountArgs} args - Arguments to filter TravelTasks to count.
     * @example
     * // Count the number of TravelTasks
     * const count = await prisma.travelTask.count({
     *   where: {
     *     // ... the filter for the TravelTasks we want to count
     *   }
     * })
    **/
    count<T extends TravelTaskCountArgs>(
      args?: Subset<T, TravelTaskCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TravelTaskCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TravelTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TravelTaskAggregateArgs>(args: Subset<T, TravelTaskAggregateArgs>): Prisma.PrismaPromise<GetTravelTaskAggregateType<T>>

    /**
     * Group by TravelTask.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TravelTaskGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TravelTaskGroupByArgs['orderBy'] }
        : { orderBy?: TravelTaskGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TravelTaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTravelTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TravelTask model
   */
  readonly fields: TravelTaskFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TravelTask.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TravelTaskClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    logs<T extends TravelTask$logsArgs<ExtArgs> = {}>(args?: Subset<T, TravelTask$logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TravelTask model
   */
  interface TravelTaskFieldRefs {
    readonly id: FieldRef<"TravelTask", 'String'>
    readonly userInput: FieldRef<"TravelTask", 'String'>
    readonly status: FieldRef<"TravelTask", 'String'>
    readonly destination: FieldRef<"TravelTask", 'String'>
    readonly createdAt: FieldRef<"TravelTask", 'DateTime'>
    readonly updatedAt: FieldRef<"TravelTask", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TravelTask findUnique
   */
  export type TravelTaskFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter, which TravelTask to fetch.
     */
    where: TravelTaskWhereUniqueInput
  }

  /**
   * TravelTask findUniqueOrThrow
   */
  export type TravelTaskFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter, which TravelTask to fetch.
     */
    where: TravelTaskWhereUniqueInput
  }

  /**
   * TravelTask findFirst
   */
  export type TravelTaskFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter, which TravelTask to fetch.
     */
    where?: TravelTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTasks to fetch.
     */
    orderBy?: TravelTaskOrderByWithRelationInput | TravelTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TravelTasks.
     */
    cursor?: TravelTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TravelTasks.
     */
    distinct?: TravelTaskScalarFieldEnum | TravelTaskScalarFieldEnum[]
  }

  /**
   * TravelTask findFirstOrThrow
   */
  export type TravelTaskFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter, which TravelTask to fetch.
     */
    where?: TravelTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTasks to fetch.
     */
    orderBy?: TravelTaskOrderByWithRelationInput | TravelTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TravelTasks.
     */
    cursor?: TravelTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTasks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TravelTasks.
     */
    distinct?: TravelTaskScalarFieldEnum | TravelTaskScalarFieldEnum[]
  }

  /**
   * TravelTask findMany
   */
  export type TravelTaskFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter, which TravelTasks to fetch.
     */
    where?: TravelTaskWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTasks to fetch.
     */
    orderBy?: TravelTaskOrderByWithRelationInput | TravelTaskOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TravelTasks.
     */
    cursor?: TravelTaskWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTasks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTasks.
     */
    skip?: number
    distinct?: TravelTaskScalarFieldEnum | TravelTaskScalarFieldEnum[]
  }

  /**
   * TravelTask create
   */
  export type TravelTaskCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * The data needed to create a TravelTask.
     */
    data: XOR<TravelTaskCreateInput, TravelTaskUncheckedCreateInput>
  }

  /**
   * TravelTask createMany
   */
  export type TravelTaskCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TravelTasks.
     */
    data: TravelTaskCreateManyInput | TravelTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TravelTask createManyAndReturn
   */
  export type TravelTaskCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * The data used to create many TravelTasks.
     */
    data: TravelTaskCreateManyInput | TravelTaskCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TravelTask update
   */
  export type TravelTaskUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * The data needed to update a TravelTask.
     */
    data: XOR<TravelTaskUpdateInput, TravelTaskUncheckedUpdateInput>
    /**
     * Choose, which TravelTask to update.
     */
    where: TravelTaskWhereUniqueInput
  }

  /**
   * TravelTask updateMany
   */
  export type TravelTaskUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TravelTasks.
     */
    data: XOR<TravelTaskUpdateManyMutationInput, TravelTaskUncheckedUpdateManyInput>
    /**
     * Filter which TravelTasks to update
     */
    where?: TravelTaskWhereInput
    /**
     * Limit how many TravelTasks to update.
     */
    limit?: number
  }

  /**
   * TravelTask updateManyAndReturn
   */
  export type TravelTaskUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * The data used to update TravelTasks.
     */
    data: XOR<TravelTaskUpdateManyMutationInput, TravelTaskUncheckedUpdateManyInput>
    /**
     * Filter which TravelTasks to update
     */
    where?: TravelTaskWhereInput
    /**
     * Limit how many TravelTasks to update.
     */
    limit?: number
  }

  /**
   * TravelTask upsert
   */
  export type TravelTaskUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * The filter to search for the TravelTask to update in case it exists.
     */
    where: TravelTaskWhereUniqueInput
    /**
     * In case the TravelTask found by the `where` argument doesn't exist, create a new TravelTask with this data.
     */
    create: XOR<TravelTaskCreateInput, TravelTaskUncheckedCreateInput>
    /**
     * In case the TravelTask was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TravelTaskUpdateInput, TravelTaskUncheckedUpdateInput>
  }

  /**
   * TravelTask delete
   */
  export type TravelTaskDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
    /**
     * Filter which TravelTask to delete.
     */
    where: TravelTaskWhereUniqueInput
  }

  /**
   * TravelTask deleteMany
   */
  export type TravelTaskDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TravelTasks to delete
     */
    where?: TravelTaskWhereInput
    /**
     * Limit how many TravelTasks to delete.
     */
    limit?: number
  }

  /**
   * TravelTask.logs
   */
  export type TravelTask$logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    where?: TravelTaskLogWhereInput
    orderBy?: TravelTaskLogOrderByWithRelationInput | TravelTaskLogOrderByWithRelationInput[]
    cursor?: TravelTaskLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TravelTaskLogScalarFieldEnum | TravelTaskLogScalarFieldEnum[]
  }

  /**
   * TravelTask without action
   */
  export type TravelTaskDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTask
     */
    select?: TravelTaskSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTask
     */
    omit?: TravelTaskOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskInclude<ExtArgs> | null
  }


  /**
   * Model TravelTaskLog
   */

  export type AggregateTravelTaskLog = {
    _count: TravelTaskLogCountAggregateOutputType | null
    _avg: TravelTaskLogAvgAggregateOutputType | null
    _sum: TravelTaskLogSumAggregateOutputType | null
    _min: TravelTaskLogMinAggregateOutputType | null
    _max: TravelTaskLogMaxAggregateOutputType | null
  }

  export type TravelTaskLogAvgAggregateOutputType = {
    id: number | null
    step: number | null
  }

  export type TravelTaskLogSumAggregateOutputType = {
    id: bigint | null
    step: number | null
  }

  export type TravelTaskLogMinAggregateOutputType = {
    id: bigint | null
    taskId: string | null
    step: number | null
    logType: string | null
    message: string | null
    createdAt: Date | null
  }

  export type TravelTaskLogMaxAggregateOutputType = {
    id: bigint | null
    taskId: string | null
    step: number | null
    logType: string | null
    message: string | null
    createdAt: Date | null
  }

  export type TravelTaskLogCountAggregateOutputType = {
    id: number
    taskId: number
    step: number
    logType: number
    message: number
    payload: number
    createdAt: number
    _all: number
  }


  export type TravelTaskLogAvgAggregateInputType = {
    id?: true
    step?: true
  }

  export type TravelTaskLogSumAggregateInputType = {
    id?: true
    step?: true
  }

  export type TravelTaskLogMinAggregateInputType = {
    id?: true
    taskId?: true
    step?: true
    logType?: true
    message?: true
    createdAt?: true
  }

  export type TravelTaskLogMaxAggregateInputType = {
    id?: true
    taskId?: true
    step?: true
    logType?: true
    message?: true
    createdAt?: true
  }

  export type TravelTaskLogCountAggregateInputType = {
    id?: true
    taskId?: true
    step?: true
    logType?: true
    message?: true
    payload?: true
    createdAt?: true
    _all?: true
  }

  export type TravelTaskLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TravelTaskLog to aggregate.
     */
    where?: TravelTaskLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTaskLogs to fetch.
     */
    orderBy?: TravelTaskLogOrderByWithRelationInput | TravelTaskLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TravelTaskLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTaskLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTaskLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TravelTaskLogs
    **/
    _count?: true | TravelTaskLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TravelTaskLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TravelTaskLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TravelTaskLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TravelTaskLogMaxAggregateInputType
  }

  export type GetTravelTaskLogAggregateType<T extends TravelTaskLogAggregateArgs> = {
        [P in keyof T & keyof AggregateTravelTaskLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTravelTaskLog[P]>
      : GetScalarType<T[P], AggregateTravelTaskLog[P]>
  }




  export type TravelTaskLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TravelTaskLogWhereInput
    orderBy?: TravelTaskLogOrderByWithAggregationInput | TravelTaskLogOrderByWithAggregationInput[]
    by: TravelTaskLogScalarFieldEnum[] | TravelTaskLogScalarFieldEnum
    having?: TravelTaskLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TravelTaskLogCountAggregateInputType | true
    _avg?: TravelTaskLogAvgAggregateInputType
    _sum?: TravelTaskLogSumAggregateInputType
    _min?: TravelTaskLogMinAggregateInputType
    _max?: TravelTaskLogMaxAggregateInputType
  }

  export type TravelTaskLogGroupByOutputType = {
    id: bigint
    taskId: string
    step: number
    logType: string
    message: string | null
    payload: JsonValue | null
    createdAt: Date
    _count: TravelTaskLogCountAggregateOutputType | null
    _avg: TravelTaskLogAvgAggregateOutputType | null
    _sum: TravelTaskLogSumAggregateOutputType | null
    _min: TravelTaskLogMinAggregateOutputType | null
    _max: TravelTaskLogMaxAggregateOutputType | null
  }

  type GetTravelTaskLogGroupByPayload<T extends TravelTaskLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TravelTaskLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TravelTaskLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TravelTaskLogGroupByOutputType[P]>
            : GetScalarType<T[P], TravelTaskLogGroupByOutputType[P]>
        }
      >
    >


  export type TravelTaskLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    step?: boolean
    logType?: boolean
    message?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["travelTaskLog"]>

  export type TravelTaskLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    step?: boolean
    logType?: boolean
    message?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["travelTaskLog"]>

  export type TravelTaskLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    step?: boolean
    logType?: boolean
    message?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["travelTaskLog"]>

  export type TravelTaskLogSelectScalar = {
    id?: boolean
    taskId?: boolean
    step?: boolean
    logType?: boolean
    message?: boolean
    payload?: boolean
    createdAt?: boolean
  }

  export type TravelTaskLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "taskId" | "step" | "logType" | "message" | "payload" | "createdAt", ExtArgs["result"]["travelTaskLog"]>
  export type TravelTaskLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }
  export type TravelTaskLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }
  export type TravelTaskLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }

  export type $TravelTaskLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TravelTaskLog"
    objects: {
      task: Prisma.$TravelTaskPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      taskId: string
      step: number
      logType: string
      message: string | null
      payload: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["travelTaskLog"]>
    composites: {}
  }

  type TravelTaskLogGetPayload<S extends boolean | null | undefined | TravelTaskLogDefaultArgs> = $Result.GetResult<Prisma.$TravelTaskLogPayload, S>

  type TravelTaskLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TravelTaskLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TravelTaskLogCountAggregateInputType | true
    }

  export interface TravelTaskLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TravelTaskLog'], meta: { name: 'TravelTaskLog' } }
    /**
     * Find zero or one TravelTaskLog that matches the filter.
     * @param {TravelTaskLogFindUniqueArgs} args - Arguments to find a TravelTaskLog
     * @example
     * // Get one TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TravelTaskLogFindUniqueArgs>(args: SelectSubset<T, TravelTaskLogFindUniqueArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one TravelTaskLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TravelTaskLogFindUniqueOrThrowArgs} args - Arguments to find a TravelTaskLog
     * @example
     * // Get one TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TravelTaskLogFindUniqueOrThrowArgs>(args: SelectSubset<T, TravelTaskLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TravelTaskLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogFindFirstArgs} args - Arguments to find a TravelTaskLog
     * @example
     * // Get one TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TravelTaskLogFindFirstArgs>(args?: SelectSubset<T, TravelTaskLogFindFirstArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first TravelTaskLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogFindFirstOrThrowArgs} args - Arguments to find a TravelTaskLog
     * @example
     * // Get one TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TravelTaskLogFindFirstOrThrowArgs>(args?: SelectSubset<T, TravelTaskLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more TravelTaskLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TravelTaskLogs
     * const travelTaskLogs = await prisma.travelTaskLog.findMany()
     * 
     * // Get first 10 TravelTaskLogs
     * const travelTaskLogs = await prisma.travelTaskLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const travelTaskLogWithIdOnly = await prisma.travelTaskLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TravelTaskLogFindManyArgs>(args?: SelectSubset<T, TravelTaskLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a TravelTaskLog.
     * @param {TravelTaskLogCreateArgs} args - Arguments to create a TravelTaskLog.
     * @example
     * // Create one TravelTaskLog
     * const TravelTaskLog = await prisma.travelTaskLog.create({
     *   data: {
     *     // ... data to create a TravelTaskLog
     *   }
     * })
     * 
     */
    create<T extends TravelTaskLogCreateArgs>(args: SelectSubset<T, TravelTaskLogCreateArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many TravelTaskLogs.
     * @param {TravelTaskLogCreateManyArgs} args - Arguments to create many TravelTaskLogs.
     * @example
     * // Create many TravelTaskLogs
     * const travelTaskLog = await prisma.travelTaskLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TravelTaskLogCreateManyArgs>(args?: SelectSubset<T, TravelTaskLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TravelTaskLogs and returns the data saved in the database.
     * @param {TravelTaskLogCreateManyAndReturnArgs} args - Arguments to create many TravelTaskLogs.
     * @example
     * // Create many TravelTaskLogs
     * const travelTaskLog = await prisma.travelTaskLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TravelTaskLogs and only return the `id`
     * const travelTaskLogWithIdOnly = await prisma.travelTaskLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TravelTaskLogCreateManyAndReturnArgs>(args?: SelectSubset<T, TravelTaskLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a TravelTaskLog.
     * @param {TravelTaskLogDeleteArgs} args - Arguments to delete one TravelTaskLog.
     * @example
     * // Delete one TravelTaskLog
     * const TravelTaskLog = await prisma.travelTaskLog.delete({
     *   where: {
     *     // ... filter to delete one TravelTaskLog
     *   }
     * })
     * 
     */
    delete<T extends TravelTaskLogDeleteArgs>(args: SelectSubset<T, TravelTaskLogDeleteArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one TravelTaskLog.
     * @param {TravelTaskLogUpdateArgs} args - Arguments to update one TravelTaskLog.
     * @example
     * // Update one TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TravelTaskLogUpdateArgs>(args: SelectSubset<T, TravelTaskLogUpdateArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more TravelTaskLogs.
     * @param {TravelTaskLogDeleteManyArgs} args - Arguments to filter TravelTaskLogs to delete.
     * @example
     * // Delete a few TravelTaskLogs
     * const { count } = await prisma.travelTaskLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TravelTaskLogDeleteManyArgs>(args?: SelectSubset<T, TravelTaskLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TravelTaskLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TravelTaskLogs
     * const travelTaskLog = await prisma.travelTaskLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TravelTaskLogUpdateManyArgs>(args: SelectSubset<T, TravelTaskLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TravelTaskLogs and returns the data updated in the database.
     * @param {TravelTaskLogUpdateManyAndReturnArgs} args - Arguments to update many TravelTaskLogs.
     * @example
     * // Update many TravelTaskLogs
     * const travelTaskLog = await prisma.travelTaskLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more TravelTaskLogs and only return the `id`
     * const travelTaskLogWithIdOnly = await prisma.travelTaskLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TravelTaskLogUpdateManyAndReturnArgs>(args: SelectSubset<T, TravelTaskLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one TravelTaskLog.
     * @param {TravelTaskLogUpsertArgs} args - Arguments to update or create a TravelTaskLog.
     * @example
     * // Update or create a TravelTaskLog
     * const travelTaskLog = await prisma.travelTaskLog.upsert({
     *   create: {
     *     // ... data to create a TravelTaskLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TravelTaskLog we want to update
     *   }
     * })
     */
    upsert<T extends TravelTaskLogUpsertArgs>(args: SelectSubset<T, TravelTaskLogUpsertArgs<ExtArgs>>): Prisma__TravelTaskLogClient<$Result.GetResult<Prisma.$TravelTaskLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of TravelTaskLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogCountArgs} args - Arguments to filter TravelTaskLogs to count.
     * @example
     * // Count the number of TravelTaskLogs
     * const count = await prisma.travelTaskLog.count({
     *   where: {
     *     // ... the filter for the TravelTaskLogs we want to count
     *   }
     * })
    **/
    count<T extends TravelTaskLogCountArgs>(
      args?: Subset<T, TravelTaskLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TravelTaskLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TravelTaskLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TravelTaskLogAggregateArgs>(args: Subset<T, TravelTaskLogAggregateArgs>): Prisma.PrismaPromise<GetTravelTaskLogAggregateType<T>>

    /**
     * Group by TravelTaskLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TravelTaskLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TravelTaskLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TravelTaskLogGroupByArgs['orderBy'] }
        : { orderBy?: TravelTaskLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TravelTaskLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTravelTaskLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TravelTaskLog model
   */
  readonly fields: TravelTaskLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TravelTaskLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TravelTaskLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    task<T extends TravelTaskDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TravelTaskDefaultArgs<ExtArgs>>): Prisma__TravelTaskClient<$Result.GetResult<Prisma.$TravelTaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TravelTaskLog model
   */
  interface TravelTaskLogFieldRefs {
    readonly id: FieldRef<"TravelTaskLog", 'BigInt'>
    readonly taskId: FieldRef<"TravelTaskLog", 'String'>
    readonly step: FieldRef<"TravelTaskLog", 'Int'>
    readonly logType: FieldRef<"TravelTaskLog", 'String'>
    readonly message: FieldRef<"TravelTaskLog", 'String'>
    readonly payload: FieldRef<"TravelTaskLog", 'Json'>
    readonly createdAt: FieldRef<"TravelTaskLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TravelTaskLog findUnique
   */
  export type TravelTaskLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter, which TravelTaskLog to fetch.
     */
    where: TravelTaskLogWhereUniqueInput
  }

  /**
   * TravelTaskLog findUniqueOrThrow
   */
  export type TravelTaskLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter, which TravelTaskLog to fetch.
     */
    where: TravelTaskLogWhereUniqueInput
  }

  /**
   * TravelTaskLog findFirst
   */
  export type TravelTaskLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter, which TravelTaskLog to fetch.
     */
    where?: TravelTaskLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTaskLogs to fetch.
     */
    orderBy?: TravelTaskLogOrderByWithRelationInput | TravelTaskLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TravelTaskLogs.
     */
    cursor?: TravelTaskLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTaskLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTaskLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TravelTaskLogs.
     */
    distinct?: TravelTaskLogScalarFieldEnum | TravelTaskLogScalarFieldEnum[]
  }

  /**
   * TravelTaskLog findFirstOrThrow
   */
  export type TravelTaskLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter, which TravelTaskLog to fetch.
     */
    where?: TravelTaskLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTaskLogs to fetch.
     */
    orderBy?: TravelTaskLogOrderByWithRelationInput | TravelTaskLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TravelTaskLogs.
     */
    cursor?: TravelTaskLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTaskLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTaskLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TravelTaskLogs.
     */
    distinct?: TravelTaskLogScalarFieldEnum | TravelTaskLogScalarFieldEnum[]
  }

  /**
   * TravelTaskLog findMany
   */
  export type TravelTaskLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter, which TravelTaskLogs to fetch.
     */
    where?: TravelTaskLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TravelTaskLogs to fetch.
     */
    orderBy?: TravelTaskLogOrderByWithRelationInput | TravelTaskLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TravelTaskLogs.
     */
    cursor?: TravelTaskLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TravelTaskLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TravelTaskLogs.
     */
    skip?: number
    distinct?: TravelTaskLogScalarFieldEnum | TravelTaskLogScalarFieldEnum[]
  }

  /**
   * TravelTaskLog create
   */
  export type TravelTaskLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * The data needed to create a TravelTaskLog.
     */
    data: XOR<TravelTaskLogCreateInput, TravelTaskLogUncheckedCreateInput>
  }

  /**
   * TravelTaskLog createMany
   */
  export type TravelTaskLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TravelTaskLogs.
     */
    data: TravelTaskLogCreateManyInput | TravelTaskLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TravelTaskLog createManyAndReturn
   */
  export type TravelTaskLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * The data used to create many TravelTaskLogs.
     */
    data: TravelTaskLogCreateManyInput | TravelTaskLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TravelTaskLog update
   */
  export type TravelTaskLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * The data needed to update a TravelTaskLog.
     */
    data: XOR<TravelTaskLogUpdateInput, TravelTaskLogUncheckedUpdateInput>
    /**
     * Choose, which TravelTaskLog to update.
     */
    where: TravelTaskLogWhereUniqueInput
  }

  /**
   * TravelTaskLog updateMany
   */
  export type TravelTaskLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TravelTaskLogs.
     */
    data: XOR<TravelTaskLogUpdateManyMutationInput, TravelTaskLogUncheckedUpdateManyInput>
    /**
     * Filter which TravelTaskLogs to update
     */
    where?: TravelTaskLogWhereInput
    /**
     * Limit how many TravelTaskLogs to update.
     */
    limit?: number
  }

  /**
   * TravelTaskLog updateManyAndReturn
   */
  export type TravelTaskLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * The data used to update TravelTaskLogs.
     */
    data: XOR<TravelTaskLogUpdateManyMutationInput, TravelTaskLogUncheckedUpdateManyInput>
    /**
     * Filter which TravelTaskLogs to update
     */
    where?: TravelTaskLogWhereInput
    /**
     * Limit how many TravelTaskLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * TravelTaskLog upsert
   */
  export type TravelTaskLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * The filter to search for the TravelTaskLog to update in case it exists.
     */
    where: TravelTaskLogWhereUniqueInput
    /**
     * In case the TravelTaskLog found by the `where` argument doesn't exist, create a new TravelTaskLog with this data.
     */
    create: XOR<TravelTaskLogCreateInput, TravelTaskLogUncheckedCreateInput>
    /**
     * In case the TravelTaskLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TravelTaskLogUpdateInput, TravelTaskLogUncheckedUpdateInput>
  }

  /**
   * TravelTaskLog delete
   */
  export type TravelTaskLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
    /**
     * Filter which TravelTaskLog to delete.
     */
    where: TravelTaskLogWhereUniqueInput
  }

  /**
   * TravelTaskLog deleteMany
   */
  export type TravelTaskLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TravelTaskLogs to delete
     */
    where?: TravelTaskLogWhereInput
    /**
     * Limit how many TravelTaskLogs to delete.
     */
    limit?: number
  }

  /**
   * TravelTaskLog without action
   */
  export type TravelTaskLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TravelTaskLog
     */
    select?: TravelTaskLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the TravelTaskLog
     */
    omit?: TravelTaskLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TravelTaskLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const RuleLibraryScalarFieldEnum: {
    id: 'id',
    key: 'key',
    rule: 'rule',
    explain: 'explain',
    createdAt: 'createdAt'
  };

  export type RuleLibraryScalarFieldEnum = (typeof RuleLibraryScalarFieldEnum)[keyof typeof RuleLibraryScalarFieldEnum]


  export const TravelTaskScalarFieldEnum: {
    id: 'id',
    userInput: 'userInput',
    status: 'status',
    destination: 'destination',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TravelTaskScalarFieldEnum = (typeof TravelTaskScalarFieldEnum)[keyof typeof TravelTaskScalarFieldEnum]


  export const TravelTaskLogScalarFieldEnum: {
    id: 'id',
    taskId: 'taskId',
    step: 'step',
    logType: 'logType',
    message: 'message',
    payload: 'payload',
    createdAt: 'createdAt'
  };

  export type TravelTaskLogScalarFieldEnum = (typeof TravelTaskLogScalarFieldEnum)[keyof typeof TravelTaskLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type RuleLibraryWhereInput = {
    AND?: RuleLibraryWhereInput | RuleLibraryWhereInput[]
    OR?: RuleLibraryWhereInput[]
    NOT?: RuleLibraryWhereInput | RuleLibraryWhereInput[]
    id?: UuidFilter<"RuleLibrary"> | string
    key?: StringFilter<"RuleLibrary"> | string
    rule?: StringFilter<"RuleLibrary"> | string
    explain?: StringFilter<"RuleLibrary"> | string
    createdAt?: DateTimeFilter<"RuleLibrary"> | Date | string
  }

  export type RuleLibraryOrderByWithRelationInput = {
    id?: SortOrder
    key?: SortOrder
    rule?: SortOrder
    explain?: SortOrder
    createdAt?: SortOrder
  }

  export type RuleLibraryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    key?: string
    AND?: RuleLibraryWhereInput | RuleLibraryWhereInput[]
    OR?: RuleLibraryWhereInput[]
    NOT?: RuleLibraryWhereInput | RuleLibraryWhereInput[]
    rule?: StringFilter<"RuleLibrary"> | string
    explain?: StringFilter<"RuleLibrary"> | string
    createdAt?: DateTimeFilter<"RuleLibrary"> | Date | string
  }, "id" | "key">

  export type RuleLibraryOrderByWithAggregationInput = {
    id?: SortOrder
    key?: SortOrder
    rule?: SortOrder
    explain?: SortOrder
    createdAt?: SortOrder
    _count?: RuleLibraryCountOrderByAggregateInput
    _max?: RuleLibraryMaxOrderByAggregateInput
    _min?: RuleLibraryMinOrderByAggregateInput
  }

  export type RuleLibraryScalarWhereWithAggregatesInput = {
    AND?: RuleLibraryScalarWhereWithAggregatesInput | RuleLibraryScalarWhereWithAggregatesInput[]
    OR?: RuleLibraryScalarWhereWithAggregatesInput[]
    NOT?: RuleLibraryScalarWhereWithAggregatesInput | RuleLibraryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"RuleLibrary"> | string
    key?: StringWithAggregatesFilter<"RuleLibrary"> | string
    rule?: StringWithAggregatesFilter<"RuleLibrary"> | string
    explain?: StringWithAggregatesFilter<"RuleLibrary"> | string
    createdAt?: DateTimeWithAggregatesFilter<"RuleLibrary"> | Date | string
  }

  export type TravelTaskWhereInput = {
    AND?: TravelTaskWhereInput | TravelTaskWhereInput[]
    OR?: TravelTaskWhereInput[]
    NOT?: TravelTaskWhereInput | TravelTaskWhereInput[]
    id?: UuidFilter<"TravelTask"> | string
    userInput?: StringFilter<"TravelTask"> | string
    status?: StringFilter<"TravelTask"> | string
    destination?: StringNullableFilter<"TravelTask"> | string | null
    createdAt?: DateTimeFilter<"TravelTask"> | Date | string
    updatedAt?: DateTimeFilter<"TravelTask"> | Date | string
    logs?: TravelTaskLogListRelationFilter
  }

  export type TravelTaskOrderByWithRelationInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    logs?: TravelTaskLogOrderByRelationAggregateInput
  }

  export type TravelTaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: TravelTaskWhereInput | TravelTaskWhereInput[]
    OR?: TravelTaskWhereInput[]
    NOT?: TravelTaskWhereInput | TravelTaskWhereInput[]
    userInput?: StringFilter<"TravelTask"> | string
    status?: StringFilter<"TravelTask"> | string
    destination?: StringNullableFilter<"TravelTask"> | string | null
    createdAt?: DateTimeFilter<"TravelTask"> | Date | string
    updatedAt?: DateTimeFilter<"TravelTask"> | Date | string
    logs?: TravelTaskLogListRelationFilter
  }, "id">

  export type TravelTaskOrderByWithAggregationInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TravelTaskCountOrderByAggregateInput
    _max?: TravelTaskMaxOrderByAggregateInput
    _min?: TravelTaskMinOrderByAggregateInput
  }

  export type TravelTaskScalarWhereWithAggregatesInput = {
    AND?: TravelTaskScalarWhereWithAggregatesInput | TravelTaskScalarWhereWithAggregatesInput[]
    OR?: TravelTaskScalarWhereWithAggregatesInput[]
    NOT?: TravelTaskScalarWhereWithAggregatesInput | TravelTaskScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"TravelTask"> | string
    userInput?: StringWithAggregatesFilter<"TravelTask"> | string
    status?: StringWithAggregatesFilter<"TravelTask"> | string
    destination?: StringNullableWithAggregatesFilter<"TravelTask"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"TravelTask"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TravelTask"> | Date | string
  }

  export type TravelTaskLogWhereInput = {
    AND?: TravelTaskLogWhereInput | TravelTaskLogWhereInput[]
    OR?: TravelTaskLogWhereInput[]
    NOT?: TravelTaskLogWhereInput | TravelTaskLogWhereInput[]
    id?: BigIntFilter<"TravelTaskLog"> | bigint | number
    taskId?: UuidFilter<"TravelTaskLog"> | string
    step?: IntFilter<"TravelTaskLog"> | number
    logType?: StringFilter<"TravelTaskLog"> | string
    message?: StringNullableFilter<"TravelTaskLog"> | string | null
    payload?: JsonNullableFilter<"TravelTaskLog">
    createdAt?: DateTimeFilter<"TravelTaskLog"> | Date | string
    task?: XOR<TravelTaskScalarRelationFilter, TravelTaskWhereInput>
  }

  export type TravelTaskLogOrderByWithRelationInput = {
    id?: SortOrder
    taskId?: SortOrder
    step?: SortOrder
    logType?: SortOrder
    message?: SortOrderInput | SortOrder
    payload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    task?: TravelTaskOrderByWithRelationInput
  }

  export type TravelTaskLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: TravelTaskLogWhereInput | TravelTaskLogWhereInput[]
    OR?: TravelTaskLogWhereInput[]
    NOT?: TravelTaskLogWhereInput | TravelTaskLogWhereInput[]
    taskId?: UuidFilter<"TravelTaskLog"> | string
    step?: IntFilter<"TravelTaskLog"> | number
    logType?: StringFilter<"TravelTaskLog"> | string
    message?: StringNullableFilter<"TravelTaskLog"> | string | null
    payload?: JsonNullableFilter<"TravelTaskLog">
    createdAt?: DateTimeFilter<"TravelTaskLog"> | Date | string
    task?: XOR<TravelTaskScalarRelationFilter, TravelTaskWhereInput>
  }, "id">

  export type TravelTaskLogOrderByWithAggregationInput = {
    id?: SortOrder
    taskId?: SortOrder
    step?: SortOrder
    logType?: SortOrder
    message?: SortOrderInput | SortOrder
    payload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: TravelTaskLogCountOrderByAggregateInput
    _avg?: TravelTaskLogAvgOrderByAggregateInput
    _max?: TravelTaskLogMaxOrderByAggregateInput
    _min?: TravelTaskLogMinOrderByAggregateInput
    _sum?: TravelTaskLogSumOrderByAggregateInput
  }

  export type TravelTaskLogScalarWhereWithAggregatesInput = {
    AND?: TravelTaskLogScalarWhereWithAggregatesInput | TravelTaskLogScalarWhereWithAggregatesInput[]
    OR?: TravelTaskLogScalarWhereWithAggregatesInput[]
    NOT?: TravelTaskLogScalarWhereWithAggregatesInput | TravelTaskLogScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"TravelTaskLog"> | bigint | number
    taskId?: UuidWithAggregatesFilter<"TravelTaskLog"> | string
    step?: IntWithAggregatesFilter<"TravelTaskLog"> | number
    logType?: StringWithAggregatesFilter<"TravelTaskLog"> | string
    message?: StringNullableWithAggregatesFilter<"TravelTaskLog"> | string | null
    payload?: JsonNullableWithAggregatesFilter<"TravelTaskLog">
    createdAt?: DateTimeWithAggregatesFilter<"TravelTaskLog"> | Date | string
  }

  export type RuleLibraryCreateInput = {
    id?: string
    key: string
    rule: string
    explain: string
    createdAt?: Date | string
  }

  export type RuleLibraryUncheckedCreateInput = {
    id?: string
    key: string
    rule: string
    explain: string
    createdAt?: Date | string
  }

  export type RuleLibraryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    rule?: StringFieldUpdateOperationsInput | string
    explain?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RuleLibraryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    rule?: StringFieldUpdateOperationsInput | string
    explain?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RuleLibraryCreateManyInput = {
    id?: string
    key: string
    rule: string
    explain: string
    createdAt?: Date | string
  }

  export type RuleLibraryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    rule?: StringFieldUpdateOperationsInput | string
    explain?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RuleLibraryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    rule?: StringFieldUpdateOperationsInput | string
    explain?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskCreateInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUncheckedCreateInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogUncheckedCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskCreateManyInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TravelTaskUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogCreateInput = {
    id?: bigint | number
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    task: TravelTaskCreateNestedOneWithoutLogsInput
  }

  export type TravelTaskLogUncheckedCreateInput = {
    id?: bigint | number
    taskId: string
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type TravelTaskLogUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    task?: TravelTaskUpdateOneRequiredWithoutLogsNestedInput
  }

  export type TravelTaskLogUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    taskId?: StringFieldUpdateOperationsInput | string
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogCreateManyInput = {
    id?: bigint | number
    taskId: string
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type TravelTaskLogUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    taskId?: StringFieldUpdateOperationsInput | string
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type RuleLibraryCountOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    rule?: SortOrder
    explain?: SortOrder
    createdAt?: SortOrder
  }

  export type RuleLibraryMaxOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    rule?: SortOrder
    explain?: SortOrder
    createdAt?: SortOrder
  }

  export type RuleLibraryMinOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    rule?: SortOrder
    explain?: SortOrder
    createdAt?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type TravelTaskLogListRelationFilter = {
    every?: TravelTaskLogWhereInput
    some?: TravelTaskLogWhereInput
    none?: TravelTaskLogWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TravelTaskLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TravelTaskCountOrderByAggregateInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TravelTaskMaxOrderByAggregateInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TravelTaskMinOrderByAggregateInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TravelTaskScalarRelationFilter = {
    is?: TravelTaskWhereInput
    isNot?: TravelTaskWhereInput
  }

  export type TravelTaskLogCountOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    step?: SortOrder
    logType?: SortOrder
    message?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
  }

  export type TravelTaskLogAvgOrderByAggregateInput = {
    id?: SortOrder
    step?: SortOrder
  }

  export type TravelTaskLogMaxOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    step?: SortOrder
    logType?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type TravelTaskLogMinOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    step?: SortOrder
    logType?: SortOrder
    message?: SortOrder
    createdAt?: SortOrder
  }

  export type TravelTaskLogSumOrderByAggregateInput = {
    id?: SortOrder
    step?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type TravelTaskLogCreateNestedManyWithoutTaskInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
  }

  export type TravelTaskLogUncheckedCreateNestedManyWithoutTaskInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type TravelTaskLogUpdateManyWithoutTaskNestedInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    upsert?: TravelTaskLogUpsertWithWhereUniqueWithoutTaskInput | TravelTaskLogUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    set?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    disconnect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    delete?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    update?: TravelTaskLogUpdateWithWhereUniqueWithoutTaskInput | TravelTaskLogUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: TravelTaskLogUpdateManyWithWhereWithoutTaskInput | TravelTaskLogUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: TravelTaskLogScalarWhereInput | TravelTaskLogScalarWhereInput[]
  }

  export type TravelTaskLogUncheckedUpdateManyWithoutTaskNestedInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    upsert?: TravelTaskLogUpsertWithWhereUniqueWithoutTaskInput | TravelTaskLogUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    set?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    disconnect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    delete?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
    update?: TravelTaskLogUpdateWithWhereUniqueWithoutTaskInput | TravelTaskLogUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: TravelTaskLogUpdateManyWithWhereWithoutTaskInput | TravelTaskLogUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: TravelTaskLogScalarWhereInput | TravelTaskLogScalarWhereInput[]
  }

  export type TravelTaskCreateNestedOneWithoutLogsInput = {
    create?: XOR<TravelTaskCreateWithoutLogsInput, TravelTaskUncheckedCreateWithoutLogsInput>
    connectOrCreate?: TravelTaskCreateOrConnectWithoutLogsInput
    connect?: TravelTaskWhereUniqueInput
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TravelTaskUpdateOneRequiredWithoutLogsNestedInput = {
    create?: XOR<TravelTaskCreateWithoutLogsInput, TravelTaskUncheckedCreateWithoutLogsInput>
    connectOrCreate?: TravelTaskCreateOrConnectWithoutLogsInput
    upsert?: TravelTaskUpsertWithoutLogsInput
    connect?: TravelTaskWhereUniqueInput
    update?: XOR<XOR<TravelTaskUpdateToOneWithWhereWithoutLogsInput, TravelTaskUpdateWithoutLogsInput>, TravelTaskUncheckedUpdateWithoutLogsInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TravelTaskLogCreateWithoutTaskInput = {
    id?: bigint | number
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type TravelTaskLogUncheckedCreateWithoutTaskInput = {
    id?: bigint | number
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type TravelTaskLogCreateOrConnectWithoutTaskInput = {
    where: TravelTaskLogWhereUniqueInput
    create: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput>
  }

  export type TravelTaskLogCreateManyTaskInputEnvelope = {
    data: TravelTaskLogCreateManyTaskInput | TravelTaskLogCreateManyTaskInput[]
    skipDuplicates?: boolean
  }

  export type TravelTaskLogUpsertWithWhereUniqueWithoutTaskInput = {
    where: TravelTaskLogWhereUniqueInput
    update: XOR<TravelTaskLogUpdateWithoutTaskInput, TravelTaskLogUncheckedUpdateWithoutTaskInput>
    create: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput>
  }

  export type TravelTaskLogUpdateWithWhereUniqueWithoutTaskInput = {
    where: TravelTaskLogWhereUniqueInput
    data: XOR<TravelTaskLogUpdateWithoutTaskInput, TravelTaskLogUncheckedUpdateWithoutTaskInput>
  }

  export type TravelTaskLogUpdateManyWithWhereWithoutTaskInput = {
    where: TravelTaskLogScalarWhereInput
    data: XOR<TravelTaskLogUpdateManyMutationInput, TravelTaskLogUncheckedUpdateManyWithoutTaskInput>
  }

  export type TravelTaskLogScalarWhereInput = {
    AND?: TravelTaskLogScalarWhereInput | TravelTaskLogScalarWhereInput[]
    OR?: TravelTaskLogScalarWhereInput[]
    NOT?: TravelTaskLogScalarWhereInput | TravelTaskLogScalarWhereInput[]
    id?: BigIntFilter<"TravelTaskLog"> | bigint | number
    taskId?: UuidFilter<"TravelTaskLog"> | string
    step?: IntFilter<"TravelTaskLog"> | number
    logType?: StringFilter<"TravelTaskLog"> | string
    message?: StringNullableFilter<"TravelTaskLog"> | string | null
    payload?: JsonNullableFilter<"TravelTaskLog">
    createdAt?: DateTimeFilter<"TravelTaskLog"> | Date | string
  }

  export type TravelTaskCreateWithoutLogsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TravelTaskUncheckedCreateWithoutLogsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TravelTaskCreateOrConnectWithoutLogsInput = {
    where: TravelTaskWhereUniqueInput
    create: XOR<TravelTaskCreateWithoutLogsInput, TravelTaskUncheckedCreateWithoutLogsInput>
  }

  export type TravelTaskUpsertWithoutLogsInput = {
    update: XOR<TravelTaskUpdateWithoutLogsInput, TravelTaskUncheckedUpdateWithoutLogsInput>
    create: XOR<TravelTaskCreateWithoutLogsInput, TravelTaskUncheckedCreateWithoutLogsInput>
    where?: TravelTaskWhereInput
  }

  export type TravelTaskUpdateToOneWithWhereWithoutLogsInput = {
    where?: TravelTaskWhereInput
    data: XOR<TravelTaskUpdateWithoutLogsInput, TravelTaskUncheckedUpdateWithoutLogsInput>
  }

  export type TravelTaskUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskUncheckedUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogCreateManyTaskInput = {
    id?: bigint | number
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type TravelTaskLogUpdateWithoutTaskInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogUncheckedUpdateWithoutTaskInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskLogUncheckedUpdateManyWithoutTaskInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    step?: IntFieldUpdateOperationsInput | number
    logType?: StringFieldUpdateOperationsInput | string
    message?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}