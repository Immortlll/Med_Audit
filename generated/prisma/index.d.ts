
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
 * Model FieldGovernanceRule
 *
 */
export type FieldGovernanceRule = $Result.DefaultSelection<Prisma.$FieldGovernanceRulePayload>
/**
 * Model ReferenceRule
 *
 */
export type ReferenceRule = $Result.DefaultSelection<Prisma.$ReferenceRulePayload>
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
 * Model QualityAuditEvent
 *
 */
export type QualityAuditEvent = $Result.DefaultSelection<Prisma.$QualityAuditEventPayload>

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
   * `prisma.fieldGovernanceRule`: Exposes CRUD operations for the **FieldGovernanceRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FieldGovernanceRules
    * const fieldGovernanceRules = await prisma.fieldGovernanceRule.findMany()
    * ```
    */
  get fieldGovernanceRule(): Prisma.FieldGovernanceRuleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.referenceRule`: Exposes CRUD operations for the **ReferenceRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReferenceRules
    * const referenceRules = await prisma.referenceRule.findMany()
    * ```
    */
  get referenceRule(): Prisma.ReferenceRuleDelegate<ExtArgs, ClientOptions>;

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

  /**
   * `prisma.qualityAuditEvent`: Exposes CRUD operations for the **QualityAuditEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more QualityAuditEvents
    * const qualityAuditEvents = await prisma.qualityAuditEvent.findMany()
    * ```
    */
  get qualityAuditEvent(): Prisma.QualityAuditEventDelegate<ExtArgs, ClientOptions>;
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
    FieldGovernanceRule: 'FieldGovernanceRule',
    ReferenceRule: 'ReferenceRule',
    TravelTask: 'TravelTask',
    TravelTaskLog: 'TravelTaskLog',
    QualityAuditEvent: 'QualityAuditEvent'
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
      modelProps: "ruleLibrary" | "fieldGovernanceRule" | "referenceRule" | "travelTask" | "travelTaskLog" | "qualityAuditEvent"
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
      FieldGovernanceRule: {
        payload: Prisma.$FieldGovernanceRulePayload<ExtArgs>
        fields: Prisma.FieldGovernanceRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FieldGovernanceRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FieldGovernanceRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          findFirst: {
            args: Prisma.FieldGovernanceRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FieldGovernanceRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          findMany: {
            args: Prisma.FieldGovernanceRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>[]
          }
          create: {
            args: Prisma.FieldGovernanceRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          createMany: {
            args: Prisma.FieldGovernanceRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FieldGovernanceRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>[]
          }
          delete: {
            args: Prisma.FieldGovernanceRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          update: {
            args: Prisma.FieldGovernanceRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          deleteMany: {
            args: Prisma.FieldGovernanceRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FieldGovernanceRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FieldGovernanceRuleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>[]
          }
          upsert: {
            args: Prisma.FieldGovernanceRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FieldGovernanceRulePayload>
          }
          aggregate: {
            args: Prisma.FieldGovernanceRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFieldGovernanceRule>
          }
          groupBy: {
            args: Prisma.FieldGovernanceRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<FieldGovernanceRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.FieldGovernanceRuleCountArgs<ExtArgs>
            result: $Utils.Optional<FieldGovernanceRuleCountAggregateOutputType> | number
          }
        }
      }
      ReferenceRule: {
        payload: Prisma.$ReferenceRulePayload<ExtArgs>
        fields: Prisma.ReferenceRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReferenceRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReferenceRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          findFirst: {
            args: Prisma.ReferenceRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReferenceRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          findMany: {
            args: Prisma.ReferenceRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>[]
          }
          create: {
            args: Prisma.ReferenceRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          createMany: {
            args: Prisma.ReferenceRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReferenceRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>[]
          }
          delete: {
            args: Prisma.ReferenceRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          update: {
            args: Prisma.ReferenceRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          deleteMany: {
            args: Prisma.ReferenceRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReferenceRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReferenceRuleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>[]
          }
          upsert: {
            args: Prisma.ReferenceRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferenceRulePayload>
          }
          aggregate: {
            args: Prisma.ReferenceRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReferenceRule>
          }
          groupBy: {
            args: Prisma.ReferenceRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReferenceRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReferenceRuleCountArgs<ExtArgs>
            result: $Utils.Optional<ReferenceRuleCountAggregateOutputType> | number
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
      QualityAuditEvent: {
        payload: Prisma.$QualityAuditEventPayload<ExtArgs>
        fields: Prisma.QualityAuditEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.QualityAuditEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.QualityAuditEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          findFirst: {
            args: Prisma.QualityAuditEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.QualityAuditEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          findMany: {
            args: Prisma.QualityAuditEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>[]
          }
          create: {
            args: Prisma.QualityAuditEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          createMany: {
            args: Prisma.QualityAuditEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.QualityAuditEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>[]
          }
          delete: {
            args: Prisma.QualityAuditEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          update: {
            args: Prisma.QualityAuditEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          deleteMany: {
            args: Prisma.QualityAuditEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.QualityAuditEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.QualityAuditEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>[]
          }
          upsert: {
            args: Prisma.QualityAuditEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QualityAuditEventPayload>
          }
          aggregate: {
            args: Prisma.QualityAuditEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateQualityAuditEvent>
          }
          groupBy: {
            args: Prisma.QualityAuditEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<QualityAuditEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.QualityAuditEventCountArgs<ExtArgs>
            result: $Utils.Optional<QualityAuditEventCountAggregateOutputType> | number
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
    fieldGovernanceRule?: FieldGovernanceRuleOmit
    referenceRule?: ReferenceRuleOmit
    travelTask?: TravelTaskOmit
    travelTaskLog?: TravelTaskLogOmit
    qualityAuditEvent?: QualityAuditEventOmit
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
    qualityAuditEvents: number
  }

  export type TravelTaskCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    logs?: boolean | TravelTaskCountOutputTypeCountLogsArgs
    qualityAuditEvents?: boolean | TravelTaskCountOutputTypeCountQualityAuditEventsArgs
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
   * TravelTaskCountOutputType without action
   */
  export type TravelTaskCountOutputTypeCountQualityAuditEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QualityAuditEventWhereInput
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
   * Model FieldGovernanceRule
   */

  export type AggregateFieldGovernanceRule = {
    _count: FieldGovernanceRuleCountAggregateOutputType | null
    _avg: FieldGovernanceRuleAvgAggregateOutputType | null
    _sum: FieldGovernanceRuleSumAggregateOutputType | null
    _min: FieldGovernanceRuleMinAggregateOutputType | null
    _max: FieldGovernanceRuleMaxAggregateOutputType | null
  }

  export type FieldGovernanceRuleAvgAggregateOutputType = {
    id: number | null
  }

  export type FieldGovernanceRuleSumAggregateOutputType = {
    id: number | null
  }

  export type FieldGovernanceRuleMinAggregateOutputType = {
    id: number | null
    enName: string | null
    zhName: string | null
    significance: string | null
    errorRange: string | null
    exceptionRange: string | null
    normalRange: string | null
    suggestion: string | null
    errorExpression: string | null
    exceptionExpression: string | null
    normalExpression: string | null
    suggestionValue: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FieldGovernanceRuleMaxAggregateOutputType = {
    id: number | null
    enName: string | null
    zhName: string | null
    significance: string | null
    errorRange: string | null
    exceptionRange: string | null
    normalRange: string | null
    suggestion: string | null
    errorExpression: string | null
    exceptionExpression: string | null
    normalExpression: string | null
    suggestionValue: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FieldGovernanceRuleCountAggregateOutputType = {
    id: number
    enName: number
    zhName: number
    significance: number
    errorRange: number
    exceptionRange: number
    normalRange: number
    suggestion: number
    errorExpression: number
    exceptionExpression: number
    normalExpression: number
    suggestionValue: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FieldGovernanceRuleAvgAggregateInputType = {
    id?: true
  }

  export type FieldGovernanceRuleSumAggregateInputType = {
    id?: true
  }

  export type FieldGovernanceRuleMinAggregateInputType = {
    id?: true
    enName?: true
    zhName?: true
    significance?: true
    errorRange?: true
    exceptionRange?: true
    normalRange?: true
    suggestion?: true
    errorExpression?: true
    exceptionExpression?: true
    normalExpression?: true
    suggestionValue?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FieldGovernanceRuleMaxAggregateInputType = {
    id?: true
    enName?: true
    zhName?: true
    significance?: true
    errorRange?: true
    exceptionRange?: true
    normalRange?: true
    suggestion?: true
    errorExpression?: true
    exceptionExpression?: true
    normalExpression?: true
    suggestionValue?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FieldGovernanceRuleCountAggregateInputType = {
    id?: true
    enName?: true
    zhName?: true
    significance?: true
    errorRange?: true
    exceptionRange?: true
    normalRange?: true
    suggestion?: true
    errorExpression?: true
    exceptionExpression?: true
    normalExpression?: true
    suggestionValue?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FieldGovernanceRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FieldGovernanceRule to aggregate.
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FieldGovernanceRules to fetch.
     */
    orderBy?: FieldGovernanceRuleOrderByWithRelationInput | FieldGovernanceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: FieldGovernanceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FieldGovernanceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FieldGovernanceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned FieldGovernanceRules
    **/
    _count?: true | FieldGovernanceRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: FieldGovernanceRuleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: FieldGovernanceRuleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: FieldGovernanceRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: FieldGovernanceRuleMaxAggregateInputType
  }

  export type GetFieldGovernanceRuleAggregateType<T extends FieldGovernanceRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateFieldGovernanceRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFieldGovernanceRule[P]>
      : GetScalarType<T[P], AggregateFieldGovernanceRule[P]>
  }




  export type FieldGovernanceRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FieldGovernanceRuleWhereInput
    orderBy?: FieldGovernanceRuleOrderByWithAggregationInput | FieldGovernanceRuleOrderByWithAggregationInput[]
    by: FieldGovernanceRuleScalarFieldEnum[] | FieldGovernanceRuleScalarFieldEnum
    having?: FieldGovernanceRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FieldGovernanceRuleCountAggregateInputType | true
    _avg?: FieldGovernanceRuleAvgAggregateInputType
    _sum?: FieldGovernanceRuleSumAggregateInputType
    _min?: FieldGovernanceRuleMinAggregateInputType
    _max?: FieldGovernanceRuleMaxAggregateInputType
  }

  export type FieldGovernanceRuleGroupByOutputType = {
    id: number
    enName: string
    zhName: string
    significance: string | null
    errorRange: string | null
    exceptionRange: string | null
    normalRange: string | null
    suggestion: string | null
    errorExpression: string
    exceptionExpression: string
    normalExpression: string
    suggestionValue: string
    createdAt: Date
    updatedAt: Date
    _count: FieldGovernanceRuleCountAggregateOutputType | null
    _avg: FieldGovernanceRuleAvgAggregateOutputType | null
    _sum: FieldGovernanceRuleSumAggregateOutputType | null
    _min: FieldGovernanceRuleMinAggregateOutputType | null
    _max: FieldGovernanceRuleMaxAggregateOutputType | null
  }

  type GetFieldGovernanceRuleGroupByPayload<T extends FieldGovernanceRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FieldGovernanceRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FieldGovernanceRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FieldGovernanceRuleGroupByOutputType[P]>
            : GetScalarType<T[P], FieldGovernanceRuleGroupByOutputType[P]>
        }
      >
    >


  export type FieldGovernanceRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enName?: boolean
    zhName?: boolean
    significance?: boolean
    errorRange?: boolean
    exceptionRange?: boolean
    normalRange?: boolean
    suggestion?: boolean
    errorExpression?: boolean
    exceptionExpression?: boolean
    normalExpression?: boolean
    suggestionValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fieldGovernanceRule"]>

  export type FieldGovernanceRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enName?: boolean
    zhName?: boolean
    significance?: boolean
    errorRange?: boolean
    exceptionRange?: boolean
    normalRange?: boolean
    suggestion?: boolean
    errorExpression?: boolean
    exceptionExpression?: boolean
    normalExpression?: boolean
    suggestionValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fieldGovernanceRule"]>

  export type FieldGovernanceRuleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    enName?: boolean
    zhName?: boolean
    significance?: boolean
    errorRange?: boolean
    exceptionRange?: boolean
    normalRange?: boolean
    suggestion?: boolean
    errorExpression?: boolean
    exceptionExpression?: boolean
    normalExpression?: boolean
    suggestionValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["fieldGovernanceRule"]>

  export type FieldGovernanceRuleSelectScalar = {
    id?: boolean
    enName?: boolean
    zhName?: boolean
    significance?: boolean
    errorRange?: boolean
    exceptionRange?: boolean
    normalRange?: boolean
    suggestion?: boolean
    errorExpression?: boolean
    exceptionExpression?: boolean
    normalExpression?: boolean
    suggestionValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FieldGovernanceRuleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "enName" | "zhName" | "significance" | "errorRange" | "exceptionRange" | "normalRange" | "suggestion" | "errorExpression" | "exceptionExpression" | "normalExpression" | "suggestionValue" | "createdAt" | "updatedAt", ExtArgs["result"]["fieldGovernanceRule"]>

  export type $FieldGovernanceRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FieldGovernanceRule"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      enName: string
      zhName: string
      significance: string | null
      errorRange: string | null
      exceptionRange: string | null
      normalRange: string | null
      suggestion: string | null
      errorExpression: string
      exceptionExpression: string
      normalExpression: string
      suggestionValue: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["fieldGovernanceRule"]>
    composites: {}
  }

  type FieldGovernanceRuleGetPayload<S extends boolean | null | undefined | FieldGovernanceRuleDefaultArgs> = $Result.GetResult<Prisma.$FieldGovernanceRulePayload, S>

  type FieldGovernanceRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FieldGovernanceRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FieldGovernanceRuleCountAggregateInputType | true
    }

  export interface FieldGovernanceRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FieldGovernanceRule'], meta: { name: 'FieldGovernanceRule' } }
    /**
     * Find zero or one FieldGovernanceRule that matches the filter.
     * @param {FieldGovernanceRuleFindUniqueArgs} args - Arguments to find a FieldGovernanceRule
     * @example
     * // Get one FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FieldGovernanceRuleFindUniqueArgs>(args: SelectSubset<T, FieldGovernanceRuleFindUniqueArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FieldGovernanceRule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FieldGovernanceRuleFindUniqueOrThrowArgs} args - Arguments to find a FieldGovernanceRule
     * @example
     * // Get one FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FieldGovernanceRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, FieldGovernanceRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FieldGovernanceRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleFindFirstArgs} args - Arguments to find a FieldGovernanceRule
     * @example
     * // Get one FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FieldGovernanceRuleFindFirstArgs>(args?: SelectSubset<T, FieldGovernanceRuleFindFirstArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FieldGovernanceRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleFindFirstOrThrowArgs} args - Arguments to find a FieldGovernanceRule
     * @example
     * // Get one FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FieldGovernanceRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, FieldGovernanceRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FieldGovernanceRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FieldGovernanceRules
     * const fieldGovernanceRules = await prisma.fieldGovernanceRule.findMany()
     *
     * // Get first 10 FieldGovernanceRules
     * const fieldGovernanceRules = await prisma.fieldGovernanceRule.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const fieldGovernanceRuleWithIdOnly = await prisma.fieldGovernanceRule.findMany({ select: { id: true } })
     *
     */
    findMany<T extends FieldGovernanceRuleFindManyArgs>(args?: SelectSubset<T, FieldGovernanceRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FieldGovernanceRule.
     * @param {FieldGovernanceRuleCreateArgs} args - Arguments to create a FieldGovernanceRule.
     * @example
     * // Create one FieldGovernanceRule
     * const FieldGovernanceRule = await prisma.fieldGovernanceRule.create({
     *   data: {
     *     // ... data to create a FieldGovernanceRule
     *   }
     * })
     *
     */
    create<T extends FieldGovernanceRuleCreateArgs>(args: SelectSubset<T, FieldGovernanceRuleCreateArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FieldGovernanceRules.
     * @param {FieldGovernanceRuleCreateManyArgs} args - Arguments to create many FieldGovernanceRules.
     * @example
     * // Create many FieldGovernanceRules
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends FieldGovernanceRuleCreateManyArgs>(args?: SelectSubset<T, FieldGovernanceRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FieldGovernanceRules and returns the data saved in the database.
     * @param {FieldGovernanceRuleCreateManyAndReturnArgs} args - Arguments to create many FieldGovernanceRules.
     * @example
     * // Create many FieldGovernanceRules
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many FieldGovernanceRules and only return the `id`
     * const fieldGovernanceRuleWithIdOnly = await prisma.fieldGovernanceRule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends FieldGovernanceRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, FieldGovernanceRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FieldGovernanceRule.
     * @param {FieldGovernanceRuleDeleteArgs} args - Arguments to delete one FieldGovernanceRule.
     * @example
     * // Delete one FieldGovernanceRule
     * const FieldGovernanceRule = await prisma.fieldGovernanceRule.delete({
     *   where: {
     *     // ... filter to delete one FieldGovernanceRule
     *   }
     * })
     *
     */
    delete<T extends FieldGovernanceRuleDeleteArgs>(args: SelectSubset<T, FieldGovernanceRuleDeleteArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FieldGovernanceRule.
     * @param {FieldGovernanceRuleUpdateArgs} args - Arguments to update one FieldGovernanceRule.
     * @example
     * // Update one FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends FieldGovernanceRuleUpdateArgs>(args: SelectSubset<T, FieldGovernanceRuleUpdateArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FieldGovernanceRules.
     * @param {FieldGovernanceRuleDeleteManyArgs} args - Arguments to filter FieldGovernanceRules to delete.
     * @example
     * // Delete a few FieldGovernanceRules
     * const { count } = await prisma.fieldGovernanceRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends FieldGovernanceRuleDeleteManyArgs>(args?: SelectSubset<T, FieldGovernanceRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FieldGovernanceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FieldGovernanceRules
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends FieldGovernanceRuleUpdateManyArgs>(args: SelectSubset<T, FieldGovernanceRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FieldGovernanceRules and returns the data updated in the database.
     * @param {FieldGovernanceRuleUpdateManyAndReturnArgs} args - Arguments to update many FieldGovernanceRules.
     * @example
     * // Update many FieldGovernanceRules
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more FieldGovernanceRules and only return the `id`
     * const fieldGovernanceRuleWithIdOnly = await prisma.fieldGovernanceRule.updateManyAndReturn({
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
    updateManyAndReturn<T extends FieldGovernanceRuleUpdateManyAndReturnArgs>(args: SelectSubset<T, FieldGovernanceRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FieldGovernanceRule.
     * @param {FieldGovernanceRuleUpsertArgs} args - Arguments to update or create a FieldGovernanceRule.
     * @example
     * // Update or create a FieldGovernanceRule
     * const fieldGovernanceRule = await prisma.fieldGovernanceRule.upsert({
     *   create: {
     *     // ... data to create a FieldGovernanceRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FieldGovernanceRule we want to update
     *   }
     * })
     */
    upsert<T extends FieldGovernanceRuleUpsertArgs>(args: SelectSubset<T, FieldGovernanceRuleUpsertArgs<ExtArgs>>): Prisma__FieldGovernanceRuleClient<$Result.GetResult<Prisma.$FieldGovernanceRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FieldGovernanceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleCountArgs} args - Arguments to filter FieldGovernanceRules to count.
     * @example
     * // Count the number of FieldGovernanceRules
     * const count = await prisma.fieldGovernanceRule.count({
     *   where: {
     *     // ... the filter for the FieldGovernanceRules we want to count
     *   }
     * })
    **/
    count<T extends FieldGovernanceRuleCountArgs>(
      args?: Subset<T, FieldGovernanceRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FieldGovernanceRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FieldGovernanceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FieldGovernanceRuleAggregateArgs>(args: Subset<T, FieldGovernanceRuleAggregateArgs>): Prisma.PrismaPromise<GetFieldGovernanceRuleAggregateType<T>>

    /**
     * Group by FieldGovernanceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FieldGovernanceRuleGroupByArgs} args - Group by arguments.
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
      T extends FieldGovernanceRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FieldGovernanceRuleGroupByArgs['orderBy'] }
        : { orderBy?: FieldGovernanceRuleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FieldGovernanceRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFieldGovernanceRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FieldGovernanceRule model
   */
  readonly fields: FieldGovernanceRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FieldGovernanceRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FieldGovernanceRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the FieldGovernanceRule model
   */
  interface FieldGovernanceRuleFieldRefs {
    readonly id: FieldRef<"FieldGovernanceRule", 'Int'>
    readonly enName: FieldRef<"FieldGovernanceRule", 'String'>
    readonly zhName: FieldRef<"FieldGovernanceRule", 'String'>
    readonly significance: FieldRef<"FieldGovernanceRule", 'String'>
    readonly errorRange: FieldRef<"FieldGovernanceRule", 'String'>
    readonly exceptionRange: FieldRef<"FieldGovernanceRule", 'String'>
    readonly normalRange: FieldRef<"FieldGovernanceRule", 'String'>
    readonly suggestion: FieldRef<"FieldGovernanceRule", 'String'>
    readonly errorExpression: FieldRef<"FieldGovernanceRule", 'String'>
    readonly exceptionExpression: FieldRef<"FieldGovernanceRule", 'String'>
    readonly normalExpression: FieldRef<"FieldGovernanceRule", 'String'>
    readonly suggestionValue: FieldRef<"FieldGovernanceRule", 'String'>
    readonly createdAt: FieldRef<"FieldGovernanceRule", 'DateTime'>
    readonly updatedAt: FieldRef<"FieldGovernanceRule", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * FieldGovernanceRule findUnique
   */
  export type FieldGovernanceRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter, which FieldGovernanceRule to fetch.
     */
    where: FieldGovernanceRuleWhereUniqueInput
  }

  /**
   * FieldGovernanceRule findUniqueOrThrow
   */
  export type FieldGovernanceRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter, which FieldGovernanceRule to fetch.
     */
    where: FieldGovernanceRuleWhereUniqueInput
  }

  /**
   * FieldGovernanceRule findFirst
   */
  export type FieldGovernanceRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter, which FieldGovernanceRule to fetch.
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FieldGovernanceRules to fetch.
     */
    orderBy?: FieldGovernanceRuleOrderByWithRelationInput | FieldGovernanceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for FieldGovernanceRules.
     */
    cursor?: FieldGovernanceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FieldGovernanceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FieldGovernanceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of FieldGovernanceRules.
     */
    distinct?: FieldGovernanceRuleScalarFieldEnum | FieldGovernanceRuleScalarFieldEnum[]
  }

  /**
   * FieldGovernanceRule findFirstOrThrow
   */
  export type FieldGovernanceRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter, which FieldGovernanceRule to fetch.
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FieldGovernanceRules to fetch.
     */
    orderBy?: FieldGovernanceRuleOrderByWithRelationInput | FieldGovernanceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for FieldGovernanceRules.
     */
    cursor?: FieldGovernanceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FieldGovernanceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FieldGovernanceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of FieldGovernanceRules.
     */
    distinct?: FieldGovernanceRuleScalarFieldEnum | FieldGovernanceRuleScalarFieldEnum[]
  }

  /**
   * FieldGovernanceRule findMany
   */
  export type FieldGovernanceRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter, which FieldGovernanceRules to fetch.
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of FieldGovernanceRules to fetch.
     */
    orderBy?: FieldGovernanceRuleOrderByWithRelationInput | FieldGovernanceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing FieldGovernanceRules.
     */
    cursor?: FieldGovernanceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` FieldGovernanceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` FieldGovernanceRules.
     */
    skip?: number
    distinct?: FieldGovernanceRuleScalarFieldEnum | FieldGovernanceRuleScalarFieldEnum[]
  }

  /**
   * FieldGovernanceRule create
   */
  export type FieldGovernanceRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * The data needed to create a FieldGovernanceRule.
     */
    data: XOR<FieldGovernanceRuleCreateInput, FieldGovernanceRuleUncheckedCreateInput>
  }

  /**
   * FieldGovernanceRule createMany
   */
  export type FieldGovernanceRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FieldGovernanceRules.
     */
    data: FieldGovernanceRuleCreateManyInput | FieldGovernanceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FieldGovernanceRule createManyAndReturn
   */
  export type FieldGovernanceRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * The data used to create many FieldGovernanceRules.
     */
    data: FieldGovernanceRuleCreateManyInput | FieldGovernanceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FieldGovernanceRule update
   */
  export type FieldGovernanceRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * The data needed to update a FieldGovernanceRule.
     */
    data: XOR<FieldGovernanceRuleUpdateInput, FieldGovernanceRuleUncheckedUpdateInput>
    /**
     * Choose, which FieldGovernanceRule to update.
     */
    where: FieldGovernanceRuleWhereUniqueInput
  }

  /**
   * FieldGovernanceRule updateMany
   */
  export type FieldGovernanceRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FieldGovernanceRules.
     */
    data: XOR<FieldGovernanceRuleUpdateManyMutationInput, FieldGovernanceRuleUncheckedUpdateManyInput>
    /**
     * Filter which FieldGovernanceRules to update
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * Limit how many FieldGovernanceRules to update.
     */
    limit?: number
  }

  /**
   * FieldGovernanceRule updateManyAndReturn
   */
  export type FieldGovernanceRuleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * The data used to update FieldGovernanceRules.
     */
    data: XOR<FieldGovernanceRuleUpdateManyMutationInput, FieldGovernanceRuleUncheckedUpdateManyInput>
    /**
     * Filter which FieldGovernanceRules to update
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * Limit how many FieldGovernanceRules to update.
     */
    limit?: number
  }

  /**
   * FieldGovernanceRule upsert
   */
  export type FieldGovernanceRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * The filter to search for the FieldGovernanceRule to update in case it exists.
     */
    where: FieldGovernanceRuleWhereUniqueInput
    /**
     * In case the FieldGovernanceRule found by the `where` argument doesn't exist, create a new FieldGovernanceRule with this data.
     */
    create: XOR<FieldGovernanceRuleCreateInput, FieldGovernanceRuleUncheckedCreateInput>
    /**
     * In case the FieldGovernanceRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FieldGovernanceRuleUpdateInput, FieldGovernanceRuleUncheckedUpdateInput>
  }

  /**
   * FieldGovernanceRule delete
   */
  export type FieldGovernanceRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
    /**
     * Filter which FieldGovernanceRule to delete.
     */
    where: FieldGovernanceRuleWhereUniqueInput
  }

  /**
   * FieldGovernanceRule deleteMany
   */
  export type FieldGovernanceRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FieldGovernanceRules to delete
     */
    where?: FieldGovernanceRuleWhereInput
    /**
     * Limit how many FieldGovernanceRules to delete.
     */
    limit?: number
  }

  /**
   * FieldGovernanceRule without action
   */
  export type FieldGovernanceRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FieldGovernanceRule
     */
    select?: FieldGovernanceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FieldGovernanceRule
     */
    omit?: FieldGovernanceRuleOmit<ExtArgs> | null
  }


  /**
   * Model ReferenceRule
   */

  export type AggregateReferenceRule = {
    _count: ReferenceRuleCountAggregateOutputType | null
    _min: ReferenceRuleMinAggregateOutputType | null
    _max: ReferenceRuleMaxAggregateOutputType | null
  }

  export type ReferenceRuleMinAggregateOutputType = {
    id: string | null
    ruleId: string | null
    domain: string | null
    canonicalField: string | null
    fieldZhName: string | null
    fieldGroup: string | null
    ruleCategory: string | null
    ruleType: string | null
    originalValue: string | null
    standardValue: string | null
    standardMeaning: string | null
    code: string | null
    codeSystem: string | null
    codeVersion: string | null
    sourceName: string | null
    sourceDocument: string | null
    sourceSection: string | null
    severity: string | null
    severityBasis: string | null
    suggestedAction: string | null
    requiresReview: boolean | null
    evidence: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReferenceRuleMaxAggregateOutputType = {
    id: string | null
    ruleId: string | null
    domain: string | null
    canonicalField: string | null
    fieldZhName: string | null
    fieldGroup: string | null
    ruleCategory: string | null
    ruleType: string | null
    originalValue: string | null
    standardValue: string | null
    standardMeaning: string | null
    code: string | null
    codeSystem: string | null
    codeVersion: string | null
    sourceName: string | null
    sourceDocument: string | null
    sourceSection: string | null
    severity: string | null
    severityBasis: string | null
    suggestedAction: string | null
    requiresReview: boolean | null
    evidence: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReferenceRuleCountAggregateOutputType = {
    id: number
    ruleId: number
    domain: number
    canonicalField: number
    fieldZhName: number
    fieldGroup: number
    ruleCategory: number
    ruleType: number
    originalValue: number
    standardValue: number
    standardMeaning: number
    code: number
    codeSystem: number
    codeVersion: number
    sourceName: number
    sourceDocument: number
    sourceSection: number
    severity: number
    severityBasis: number
    suggestedAction: number
    requiresReview: number
    aliases: number
    evidence: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ReferenceRuleMinAggregateInputType = {
    id?: true
    ruleId?: true
    domain?: true
    canonicalField?: true
    fieldZhName?: true
    fieldGroup?: true
    ruleCategory?: true
    ruleType?: true
    originalValue?: true
    standardValue?: true
    standardMeaning?: true
    code?: true
    codeSystem?: true
    codeVersion?: true
    sourceName?: true
    sourceDocument?: true
    sourceSection?: true
    severity?: true
    severityBasis?: true
    suggestedAction?: true
    requiresReview?: true
    evidence?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReferenceRuleMaxAggregateInputType = {
    id?: true
    ruleId?: true
    domain?: true
    canonicalField?: true
    fieldZhName?: true
    fieldGroup?: true
    ruleCategory?: true
    ruleType?: true
    originalValue?: true
    standardValue?: true
    standardMeaning?: true
    code?: true
    codeSystem?: true
    codeVersion?: true
    sourceName?: true
    sourceDocument?: true
    sourceSection?: true
    severity?: true
    severityBasis?: true
    suggestedAction?: true
    requiresReview?: true
    evidence?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReferenceRuleCountAggregateInputType = {
    id?: true
    ruleId?: true
    domain?: true
    canonicalField?: true
    fieldZhName?: true
    fieldGroup?: true
    ruleCategory?: true
    ruleType?: true
    originalValue?: true
    standardValue?: true
    standardMeaning?: true
    code?: true
    codeSystem?: true
    codeVersion?: true
    sourceName?: true
    sourceDocument?: true
    sourceSection?: true
    severity?: true
    severityBasis?: true
    suggestedAction?: true
    requiresReview?: true
    aliases?: true
    evidence?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ReferenceRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReferenceRule to aggregate.
     */
    where?: ReferenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ReferenceRules to fetch.
     */
    orderBy?: ReferenceRuleOrderByWithRelationInput | ReferenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: ReferenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ReferenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ReferenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ReferenceRules
    **/
    _count?: true | ReferenceRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ReferenceRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ReferenceRuleMaxAggregateInputType
  }

  export type GetReferenceRuleAggregateType<T extends ReferenceRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateReferenceRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReferenceRule[P]>
      : GetScalarType<T[P], AggregateReferenceRule[P]>
  }




  export type ReferenceRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReferenceRuleWhereInput
    orderBy?: ReferenceRuleOrderByWithAggregationInput | ReferenceRuleOrderByWithAggregationInput[]
    by: ReferenceRuleScalarFieldEnum[] | ReferenceRuleScalarFieldEnum
    having?: ReferenceRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReferenceRuleCountAggregateInputType | true
    _min?: ReferenceRuleMinAggregateInputType
    _max?: ReferenceRuleMaxAggregateInputType
  }

  export type ReferenceRuleGroupByOutputType = {
    id: string
    ruleId: string
    domain: string
    canonicalField: string
    fieldZhName: string | null
    fieldGroup: string | null
    ruleCategory: string | null
    ruleType: string | null
    originalValue: string | null
    standardValue: string | null
    standardMeaning: string | null
    code: string | null
    codeSystem: string | null
    codeVersion: string | null
    sourceName: string
    sourceDocument: string | null
    sourceSection: string | null
    severity: string | null
    severityBasis: string | null
    suggestedAction: string | null
    requiresReview: boolean
    aliases: JsonValue | null
    evidence: string | null
    createdAt: Date
    updatedAt: Date
    _count: ReferenceRuleCountAggregateOutputType | null
    _min: ReferenceRuleMinAggregateOutputType | null
    _max: ReferenceRuleMaxAggregateOutputType | null
  }

  type GetReferenceRuleGroupByPayload<T extends ReferenceRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReferenceRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReferenceRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReferenceRuleGroupByOutputType[P]>
            : GetScalarType<T[P], ReferenceRuleGroupByOutputType[P]>
        }
      >
    >


  export type ReferenceRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ruleId?: boolean
    domain?: boolean
    canonicalField?: boolean
    fieldZhName?: boolean
    fieldGroup?: boolean
    ruleCategory?: boolean
    ruleType?: boolean
    originalValue?: boolean
    standardValue?: boolean
    standardMeaning?: boolean
    code?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    sourceName?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    severity?: boolean
    severityBasis?: boolean
    suggestedAction?: boolean
    requiresReview?: boolean
    aliases?: boolean
    evidence?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referenceRule"]>

  export type ReferenceRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ruleId?: boolean
    domain?: boolean
    canonicalField?: boolean
    fieldZhName?: boolean
    fieldGroup?: boolean
    ruleCategory?: boolean
    ruleType?: boolean
    originalValue?: boolean
    standardValue?: boolean
    standardMeaning?: boolean
    code?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    sourceName?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    severity?: boolean
    severityBasis?: boolean
    suggestedAction?: boolean
    requiresReview?: boolean
    aliases?: boolean
    evidence?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referenceRule"]>

  export type ReferenceRuleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ruleId?: boolean
    domain?: boolean
    canonicalField?: boolean
    fieldZhName?: boolean
    fieldGroup?: boolean
    ruleCategory?: boolean
    ruleType?: boolean
    originalValue?: boolean
    standardValue?: boolean
    standardMeaning?: boolean
    code?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    sourceName?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    severity?: boolean
    severityBasis?: boolean
    suggestedAction?: boolean
    requiresReview?: boolean
    aliases?: boolean
    evidence?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referenceRule"]>

  export type ReferenceRuleSelectScalar = {
    id?: boolean
    ruleId?: boolean
    domain?: boolean
    canonicalField?: boolean
    fieldZhName?: boolean
    fieldGroup?: boolean
    ruleCategory?: boolean
    ruleType?: boolean
    originalValue?: boolean
    standardValue?: boolean
    standardMeaning?: boolean
    code?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    sourceName?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    severity?: boolean
    severityBasis?: boolean
    suggestedAction?: boolean
    requiresReview?: boolean
    aliases?: boolean
    evidence?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ReferenceRuleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "ruleId" | "domain" | "canonicalField" | "fieldZhName" | "fieldGroup" | "ruleCategory" | "ruleType" | "originalValue" | "standardValue" | "standardMeaning" | "code" | "codeSystem" | "codeVersion" | "sourceName" | "sourceDocument" | "sourceSection" | "severity" | "severityBasis" | "suggestedAction" | "requiresReview" | "aliases" | "evidence" | "createdAt" | "updatedAt", ExtArgs["result"]["referenceRule"]>

  export type $ReferenceRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReferenceRule"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ruleId: string
      domain: string
      canonicalField: string
      fieldZhName: string | null
      fieldGroup: string | null
      ruleCategory: string | null
      ruleType: string | null
      originalValue: string | null
      standardValue: string | null
      standardMeaning: string | null
      code: string | null
      codeSystem: string | null
      codeVersion: string | null
      sourceName: string
      sourceDocument: string | null
      sourceSection: string | null
      severity: string | null
      severityBasis: string | null
      suggestedAction: string | null
      requiresReview: boolean
      aliases: Prisma.JsonValue | null
      evidence: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["referenceRule"]>
    composites: {}
  }

  type ReferenceRuleGetPayload<S extends boolean | null | undefined | ReferenceRuleDefaultArgs> = $Result.GetResult<Prisma.$ReferenceRulePayload, S>

  type ReferenceRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReferenceRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReferenceRuleCountAggregateInputType | true
    }

  export interface ReferenceRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReferenceRule'], meta: { name: 'ReferenceRule' } }
    /**
     * Find zero or one ReferenceRule that matches the filter.
     * @param {ReferenceRuleFindUniqueArgs} args - Arguments to find a ReferenceRule
     * @example
     * // Get one ReferenceRule
     * const referenceRule = await prisma.referenceRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReferenceRuleFindUniqueArgs>(args: SelectSubset<T, ReferenceRuleFindUniqueArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ReferenceRule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReferenceRuleFindUniqueOrThrowArgs} args - Arguments to find a ReferenceRule
     * @example
     * // Get one ReferenceRule
     * const referenceRule = await prisma.referenceRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReferenceRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, ReferenceRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReferenceRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleFindFirstArgs} args - Arguments to find a ReferenceRule
     * @example
     * // Get one ReferenceRule
     * const referenceRule = await prisma.referenceRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReferenceRuleFindFirstArgs>(args?: SelectSubset<T, ReferenceRuleFindFirstArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReferenceRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleFindFirstOrThrowArgs} args - Arguments to find a ReferenceRule
     * @example
     * // Get one ReferenceRule
     * const referenceRule = await prisma.referenceRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReferenceRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, ReferenceRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ReferenceRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReferenceRules
     * const referenceRules = await prisma.referenceRule.findMany()
     *
     * // Get first 10 ReferenceRules
     * const referenceRules = await prisma.referenceRule.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const referenceRuleWithIdOnly = await prisma.referenceRule.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ReferenceRuleFindManyArgs>(args?: SelectSubset<T, ReferenceRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ReferenceRule.
     * @param {ReferenceRuleCreateArgs} args - Arguments to create a ReferenceRule.
     * @example
     * // Create one ReferenceRule
     * const ReferenceRule = await prisma.referenceRule.create({
     *   data: {
     *     // ... data to create a ReferenceRule
     *   }
     * })
     *
     */
    create<T extends ReferenceRuleCreateArgs>(args: SelectSubset<T, ReferenceRuleCreateArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ReferenceRules.
     * @param {ReferenceRuleCreateManyArgs} args - Arguments to create many ReferenceRules.
     * @example
     * // Create many ReferenceRules
     * const referenceRule = await prisma.referenceRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ReferenceRuleCreateManyArgs>(args?: SelectSubset<T, ReferenceRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReferenceRules and returns the data saved in the database.
     * @param {ReferenceRuleCreateManyAndReturnArgs} args - Arguments to create many ReferenceRules.
     * @example
     * // Create many ReferenceRules
     * const referenceRule = await prisma.referenceRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ReferenceRules and only return the `id`
     * const referenceRuleWithIdOnly = await prisma.referenceRule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ReferenceRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, ReferenceRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ReferenceRule.
     * @param {ReferenceRuleDeleteArgs} args - Arguments to delete one ReferenceRule.
     * @example
     * // Delete one ReferenceRule
     * const ReferenceRule = await prisma.referenceRule.delete({
     *   where: {
     *     // ... filter to delete one ReferenceRule
     *   }
     * })
     *
     */
    delete<T extends ReferenceRuleDeleteArgs>(args: SelectSubset<T, ReferenceRuleDeleteArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ReferenceRule.
     * @param {ReferenceRuleUpdateArgs} args - Arguments to update one ReferenceRule.
     * @example
     * // Update one ReferenceRule
     * const referenceRule = await prisma.referenceRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ReferenceRuleUpdateArgs>(args: SelectSubset<T, ReferenceRuleUpdateArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ReferenceRules.
     * @param {ReferenceRuleDeleteManyArgs} args - Arguments to filter ReferenceRules to delete.
     * @example
     * // Delete a few ReferenceRules
     * const { count } = await prisma.referenceRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ReferenceRuleDeleteManyArgs>(args?: SelectSubset<T, ReferenceRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReferenceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReferenceRules
     * const referenceRule = await prisma.referenceRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ReferenceRuleUpdateManyArgs>(args: SelectSubset<T, ReferenceRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReferenceRules and returns the data updated in the database.
     * @param {ReferenceRuleUpdateManyAndReturnArgs} args - Arguments to update many ReferenceRules.
     * @example
     * // Update many ReferenceRules
     * const referenceRule = await prisma.referenceRule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ReferenceRules and only return the `id`
     * const referenceRuleWithIdOnly = await prisma.referenceRule.updateManyAndReturn({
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
    updateManyAndReturn<T extends ReferenceRuleUpdateManyAndReturnArgs>(args: SelectSubset<T, ReferenceRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ReferenceRule.
     * @param {ReferenceRuleUpsertArgs} args - Arguments to update or create a ReferenceRule.
     * @example
     * // Update or create a ReferenceRule
     * const referenceRule = await prisma.referenceRule.upsert({
     *   create: {
     *     // ... data to create a ReferenceRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReferenceRule we want to update
     *   }
     * })
     */
    upsert<T extends ReferenceRuleUpsertArgs>(args: SelectSubset<T, ReferenceRuleUpsertArgs<ExtArgs>>): Prisma__ReferenceRuleClient<$Result.GetResult<Prisma.$ReferenceRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ReferenceRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleCountArgs} args - Arguments to filter ReferenceRules to count.
     * @example
     * // Count the number of ReferenceRules
     * const count = await prisma.referenceRule.count({
     *   where: {
     *     // ... the filter for the ReferenceRules we want to count
     *   }
     * })
    **/
    count<T extends ReferenceRuleCountArgs>(
      args?: Subset<T, ReferenceRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReferenceRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReferenceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ReferenceRuleAggregateArgs>(args: Subset<T, ReferenceRuleAggregateArgs>): Prisma.PrismaPromise<GetReferenceRuleAggregateType<T>>

    /**
     * Group by ReferenceRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferenceRuleGroupByArgs} args - Group by arguments.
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
      T extends ReferenceRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReferenceRuleGroupByArgs['orderBy'] }
        : { orderBy?: ReferenceRuleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ReferenceRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReferenceRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReferenceRule model
   */
  readonly fields: ReferenceRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReferenceRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReferenceRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the ReferenceRule model
   */
  interface ReferenceRuleFieldRefs {
    readonly id: FieldRef<"ReferenceRule", 'String'>
    readonly ruleId: FieldRef<"ReferenceRule", 'String'>
    readonly domain: FieldRef<"ReferenceRule", 'String'>
    readonly canonicalField: FieldRef<"ReferenceRule", 'String'>
    readonly fieldZhName: FieldRef<"ReferenceRule", 'String'>
    readonly fieldGroup: FieldRef<"ReferenceRule", 'String'>
    readonly ruleCategory: FieldRef<"ReferenceRule", 'String'>
    readonly ruleType: FieldRef<"ReferenceRule", 'String'>
    readonly originalValue: FieldRef<"ReferenceRule", 'String'>
    readonly standardValue: FieldRef<"ReferenceRule", 'String'>
    readonly standardMeaning: FieldRef<"ReferenceRule", 'String'>
    readonly code: FieldRef<"ReferenceRule", 'String'>
    readonly codeSystem: FieldRef<"ReferenceRule", 'String'>
    readonly codeVersion: FieldRef<"ReferenceRule", 'String'>
    readonly sourceName: FieldRef<"ReferenceRule", 'String'>
    readonly sourceDocument: FieldRef<"ReferenceRule", 'String'>
    readonly sourceSection: FieldRef<"ReferenceRule", 'String'>
    readonly severity: FieldRef<"ReferenceRule", 'String'>
    readonly severityBasis: FieldRef<"ReferenceRule", 'String'>
    readonly suggestedAction: FieldRef<"ReferenceRule", 'String'>
    readonly requiresReview: FieldRef<"ReferenceRule", 'Boolean'>
    readonly aliases: FieldRef<"ReferenceRule", 'Json'>
    readonly evidence: FieldRef<"ReferenceRule", 'String'>
    readonly createdAt: FieldRef<"ReferenceRule", 'DateTime'>
    readonly updatedAt: FieldRef<"ReferenceRule", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * ReferenceRule findUnique
   */
  export type ReferenceRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter, which ReferenceRule to fetch.
     */
    where: ReferenceRuleWhereUniqueInput
  }

  /**
   * ReferenceRule findUniqueOrThrow
   */
  export type ReferenceRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter, which ReferenceRule to fetch.
     */
    where: ReferenceRuleWhereUniqueInput
  }

  /**
   * ReferenceRule findFirst
   */
  export type ReferenceRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter, which ReferenceRule to fetch.
     */
    where?: ReferenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ReferenceRules to fetch.
     */
    orderBy?: ReferenceRuleOrderByWithRelationInput | ReferenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ReferenceRules.
     */
    cursor?: ReferenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ReferenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ReferenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ReferenceRules.
     */
    distinct?: ReferenceRuleScalarFieldEnum | ReferenceRuleScalarFieldEnum[]
  }

  /**
   * ReferenceRule findFirstOrThrow
   */
  export type ReferenceRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter, which ReferenceRule to fetch.
     */
    where?: ReferenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ReferenceRules to fetch.
     */
    orderBy?: ReferenceRuleOrderByWithRelationInput | ReferenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ReferenceRules.
     */
    cursor?: ReferenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ReferenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ReferenceRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ReferenceRules.
     */
    distinct?: ReferenceRuleScalarFieldEnum | ReferenceRuleScalarFieldEnum[]
  }

  /**
   * ReferenceRule findMany
   */
  export type ReferenceRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter, which ReferenceRules to fetch.
     */
    where?: ReferenceRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ReferenceRules to fetch.
     */
    orderBy?: ReferenceRuleOrderByWithRelationInput | ReferenceRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ReferenceRules.
     */
    cursor?: ReferenceRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ReferenceRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ReferenceRules.
     */
    skip?: number
    distinct?: ReferenceRuleScalarFieldEnum | ReferenceRuleScalarFieldEnum[]
  }

  /**
   * ReferenceRule create
   */
  export type ReferenceRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * The data needed to create a ReferenceRule.
     */
    data: XOR<ReferenceRuleCreateInput, ReferenceRuleUncheckedCreateInput>
  }

  /**
   * ReferenceRule createMany
   */
  export type ReferenceRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReferenceRules.
     */
    data: ReferenceRuleCreateManyInput | ReferenceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReferenceRule createManyAndReturn
   */
  export type ReferenceRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * The data used to create many ReferenceRules.
     */
    data: ReferenceRuleCreateManyInput | ReferenceRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ReferenceRule update
   */
  export type ReferenceRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * The data needed to update a ReferenceRule.
     */
    data: XOR<ReferenceRuleUpdateInput, ReferenceRuleUncheckedUpdateInput>
    /**
     * Choose, which ReferenceRule to update.
     */
    where: ReferenceRuleWhereUniqueInput
  }

  /**
   * ReferenceRule updateMany
   */
  export type ReferenceRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReferenceRules.
     */
    data: XOR<ReferenceRuleUpdateManyMutationInput, ReferenceRuleUncheckedUpdateManyInput>
    /**
     * Filter which ReferenceRules to update
     */
    where?: ReferenceRuleWhereInput
    /**
     * Limit how many ReferenceRules to update.
     */
    limit?: number
  }

  /**
   * ReferenceRule updateManyAndReturn
   */
  export type ReferenceRuleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * The data used to update ReferenceRules.
     */
    data: XOR<ReferenceRuleUpdateManyMutationInput, ReferenceRuleUncheckedUpdateManyInput>
    /**
     * Filter which ReferenceRules to update
     */
    where?: ReferenceRuleWhereInput
    /**
     * Limit how many ReferenceRules to update.
     */
    limit?: number
  }

  /**
   * ReferenceRule upsert
   */
  export type ReferenceRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * The filter to search for the ReferenceRule to update in case it exists.
     */
    where: ReferenceRuleWhereUniqueInput
    /**
     * In case the ReferenceRule found by the `where` argument doesn't exist, create a new ReferenceRule with this data.
     */
    create: XOR<ReferenceRuleCreateInput, ReferenceRuleUncheckedCreateInput>
    /**
     * In case the ReferenceRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReferenceRuleUpdateInput, ReferenceRuleUncheckedUpdateInput>
  }

  /**
   * ReferenceRule delete
   */
  export type ReferenceRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
    /**
     * Filter which ReferenceRule to delete.
     */
    where: ReferenceRuleWhereUniqueInput
  }

  /**
   * ReferenceRule deleteMany
   */
  export type ReferenceRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReferenceRules to delete
     */
    where?: ReferenceRuleWhereInput
    /**
     * Limit how many ReferenceRules to delete.
     */
    limit?: number
  }

  /**
   * ReferenceRule without action
   */
  export type ReferenceRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferenceRule
     */
    select?: ReferenceRuleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferenceRule
     */
    omit?: ReferenceRuleOmit<ExtArgs> | null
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
    qualityAuditEvents?: boolean | TravelTask$qualityAuditEventsArgs<ExtArgs>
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
    qualityAuditEvents?: boolean | TravelTask$qualityAuditEventsArgs<ExtArgs>
    _count?: boolean | TravelTaskCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TravelTaskIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type TravelTaskIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TravelTaskPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TravelTask"
    objects: {
      logs: Prisma.$TravelTaskLogPayload<ExtArgs>[]
      qualityAuditEvents: Prisma.$QualityAuditEventPayload<ExtArgs>[]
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
    qualityAuditEvents<T extends TravelTask$qualityAuditEventsArgs<ExtArgs> = {}>(args?: Subset<T, TravelTask$qualityAuditEventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * TravelTask.qualityAuditEvents
   */
  export type TravelTask$qualityAuditEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    where?: QualityAuditEventWhereInput
    orderBy?: QualityAuditEventOrderByWithRelationInput | QualityAuditEventOrderByWithRelationInput[]
    cursor?: QualityAuditEventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QualityAuditEventScalarFieldEnum | QualityAuditEventScalarFieldEnum[]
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
   * Model QualityAuditEvent
   */

  export type AggregateQualityAuditEvent = {
    _count: QualityAuditEventCountAggregateOutputType | null
    _avg: QualityAuditEventAvgAggregateOutputType | null
    _sum: QualityAuditEventSumAggregateOutputType | null
    _min: QualityAuditEventMinAggregateOutputType | null
    _max: QualityAuditEventMaxAggregateOutputType | null
  }

  export type QualityAuditEventAvgAggregateOutputType = {
    sourceRowNumber: number | null
  }

  export type QualityAuditEventSumAggregateOutputType = {
    sourceRowNumber: number | null
  }

  export type QualityAuditEventMinAggregateOutputType = {
    id: string | null
    taskId: string | null
    eventType: string | null
    uploadBatchId: string | null
    sourceFileName: string | null
    sourceSheet: string | null
    sourceRowNumber: number | null
    sourceRecordId: string | null
    originalField: string | null
    standardField: string | null
    originalValue: string | null
    suggestedValue: string | null
    finalValue: string | null
    originalCode: string | null
    standardCode: string | null
    codeSystem: string | null
    codeVersion: string | null
    valueSet: string | null
    mappingRuleId: string | null
    mappingRuleVersion: string | null
    sourceDocument: string | null
    sourceSection: string | null
    operationSource: string | null
    operationType: string | null
    reviewStatus: string | null
    reviewDecision: string | null
    reviewerId: string | null
    reviewedAt: Date | null
    reviewComment: string | null
    parentEventId: string | null
    createdAt: Date | null
  }

  export type QualityAuditEventMaxAggregateOutputType = {
    id: string | null
    taskId: string | null
    eventType: string | null
    uploadBatchId: string | null
    sourceFileName: string | null
    sourceSheet: string | null
    sourceRowNumber: number | null
    sourceRecordId: string | null
    originalField: string | null
    standardField: string | null
    originalValue: string | null
    suggestedValue: string | null
    finalValue: string | null
    originalCode: string | null
    standardCode: string | null
    codeSystem: string | null
    codeVersion: string | null
    valueSet: string | null
    mappingRuleId: string | null
    mappingRuleVersion: string | null
    sourceDocument: string | null
    sourceSection: string | null
    operationSource: string | null
    operationType: string | null
    reviewStatus: string | null
    reviewDecision: string | null
    reviewerId: string | null
    reviewedAt: Date | null
    reviewComment: string | null
    parentEventId: string | null
    createdAt: Date | null
  }

  export type QualityAuditEventCountAggregateOutputType = {
    id: number
    taskId: number
    eventType: number
    uploadBatchId: number
    sourceFileName: number
    sourceSheet: number
    sourceRowNumber: number
    sourceRecordId: number
    originalField: number
    standardField: number
    originalValue: number
    suggestedValue: number
    finalValue: number
    originalCode: number
    standardCode: number
    codeSystem: number
    codeVersion: number
    valueSet: number
    mappingRuleId: number
    mappingRuleVersion: number
    evidenceReferenceIds: number
    sourceDocument: number
    sourceSection: number
    operationSource: number
    operationType: number
    reviewStatus: number
    reviewDecision: number
    reviewerId: number
    reviewedAt: number
    reviewComment: number
    parentEventId: number
    payload: number
    createdAt: number
    _all: number
  }


  export type QualityAuditEventAvgAggregateInputType = {
    sourceRowNumber?: true
  }

  export type QualityAuditEventSumAggregateInputType = {
    sourceRowNumber?: true
  }

  export type QualityAuditEventMinAggregateInputType = {
    id?: true
    taskId?: true
    eventType?: true
    uploadBatchId?: true
    sourceFileName?: true
    sourceSheet?: true
    sourceRowNumber?: true
    sourceRecordId?: true
    originalField?: true
    standardField?: true
    originalValue?: true
    suggestedValue?: true
    finalValue?: true
    originalCode?: true
    standardCode?: true
    codeSystem?: true
    codeVersion?: true
    valueSet?: true
    mappingRuleId?: true
    mappingRuleVersion?: true
    sourceDocument?: true
    sourceSection?: true
    operationSource?: true
    operationType?: true
    reviewStatus?: true
    reviewDecision?: true
    reviewerId?: true
    reviewedAt?: true
    reviewComment?: true
    parentEventId?: true
    createdAt?: true
  }

  export type QualityAuditEventMaxAggregateInputType = {
    id?: true
    taskId?: true
    eventType?: true
    uploadBatchId?: true
    sourceFileName?: true
    sourceSheet?: true
    sourceRowNumber?: true
    sourceRecordId?: true
    originalField?: true
    standardField?: true
    originalValue?: true
    suggestedValue?: true
    finalValue?: true
    originalCode?: true
    standardCode?: true
    codeSystem?: true
    codeVersion?: true
    valueSet?: true
    mappingRuleId?: true
    mappingRuleVersion?: true
    sourceDocument?: true
    sourceSection?: true
    operationSource?: true
    operationType?: true
    reviewStatus?: true
    reviewDecision?: true
    reviewerId?: true
    reviewedAt?: true
    reviewComment?: true
    parentEventId?: true
    createdAt?: true
  }

  export type QualityAuditEventCountAggregateInputType = {
    id?: true
    taskId?: true
    eventType?: true
    uploadBatchId?: true
    sourceFileName?: true
    sourceSheet?: true
    sourceRowNumber?: true
    sourceRecordId?: true
    originalField?: true
    standardField?: true
    originalValue?: true
    suggestedValue?: true
    finalValue?: true
    originalCode?: true
    standardCode?: true
    codeSystem?: true
    codeVersion?: true
    valueSet?: true
    mappingRuleId?: true
    mappingRuleVersion?: true
    evidenceReferenceIds?: true
    sourceDocument?: true
    sourceSection?: true
    operationSource?: true
    operationType?: true
    reviewStatus?: true
    reviewDecision?: true
    reviewerId?: true
    reviewedAt?: true
    reviewComment?: true
    parentEventId?: true
    payload?: true
    createdAt?: true
    _all?: true
  }

  export type QualityAuditEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QualityAuditEvent to aggregate.
     */
    where?: QualityAuditEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QualityAuditEvents to fetch.
     */
    orderBy?: QualityAuditEventOrderByWithRelationInput | QualityAuditEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: QualityAuditEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QualityAuditEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QualityAuditEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned QualityAuditEvents
    **/
    _count?: true | QualityAuditEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: QualityAuditEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: QualityAuditEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: QualityAuditEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: QualityAuditEventMaxAggregateInputType
  }

  export type GetQualityAuditEventAggregateType<T extends QualityAuditEventAggregateArgs> = {
        [P in keyof T & keyof AggregateQualityAuditEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateQualityAuditEvent[P]>
      : GetScalarType<T[P], AggregateQualityAuditEvent[P]>
  }




  export type QualityAuditEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QualityAuditEventWhereInput
    orderBy?: QualityAuditEventOrderByWithAggregationInput | QualityAuditEventOrderByWithAggregationInput[]
    by: QualityAuditEventScalarFieldEnum[] | QualityAuditEventScalarFieldEnum
    having?: QualityAuditEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: QualityAuditEventCountAggregateInputType | true
    _avg?: QualityAuditEventAvgAggregateInputType
    _sum?: QualityAuditEventSumAggregateInputType
    _min?: QualityAuditEventMinAggregateInputType
    _max?: QualityAuditEventMaxAggregateInputType
  }

  export type QualityAuditEventGroupByOutputType = {
    id: string
    taskId: string
    eventType: string
    uploadBatchId: string | null
    sourceFileName: string | null
    sourceSheet: string | null
    sourceRowNumber: number | null
    sourceRecordId: string | null
    originalField: string | null
    standardField: string | null
    originalValue: string | null
    suggestedValue: string | null
    finalValue: string | null
    originalCode: string | null
    standardCode: string | null
    codeSystem: string | null
    codeVersion: string | null
    valueSet: string | null
    mappingRuleId: string | null
    mappingRuleVersion: string | null
    evidenceReferenceIds: JsonValue | null
    sourceDocument: string | null
    sourceSection: string | null
    operationSource: string
    operationType: string
    reviewStatus: string
    reviewDecision: string | null
    reviewerId: string | null
    reviewedAt: Date | null
    reviewComment: string | null
    parentEventId: string | null
    payload: JsonValue | null
    createdAt: Date
    _count: QualityAuditEventCountAggregateOutputType | null
    _avg: QualityAuditEventAvgAggregateOutputType | null
    _sum: QualityAuditEventSumAggregateOutputType | null
    _min: QualityAuditEventMinAggregateOutputType | null
    _max: QualityAuditEventMaxAggregateOutputType | null
  }

  type GetQualityAuditEventGroupByPayload<T extends QualityAuditEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<QualityAuditEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof QualityAuditEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], QualityAuditEventGroupByOutputType[P]>
            : GetScalarType<T[P], QualityAuditEventGroupByOutputType[P]>
        }
      >
    >


  export type QualityAuditEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    eventType?: boolean
    uploadBatchId?: boolean
    sourceFileName?: boolean
    sourceSheet?: boolean
    sourceRowNumber?: boolean
    sourceRecordId?: boolean
    originalField?: boolean
    standardField?: boolean
    originalValue?: boolean
    suggestedValue?: boolean
    finalValue?: boolean
    originalCode?: boolean
    standardCode?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    valueSet?: boolean
    mappingRuleId?: boolean
    mappingRuleVersion?: boolean
    evidenceReferenceIds?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    operationSource?: boolean
    operationType?: boolean
    reviewStatus?: boolean
    reviewDecision?: boolean
    reviewerId?: boolean
    reviewedAt?: boolean
    reviewComment?: boolean
    parentEventId?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["qualityAuditEvent"]>

  export type QualityAuditEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    eventType?: boolean
    uploadBatchId?: boolean
    sourceFileName?: boolean
    sourceSheet?: boolean
    sourceRowNumber?: boolean
    sourceRecordId?: boolean
    originalField?: boolean
    standardField?: boolean
    originalValue?: boolean
    suggestedValue?: boolean
    finalValue?: boolean
    originalCode?: boolean
    standardCode?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    valueSet?: boolean
    mappingRuleId?: boolean
    mappingRuleVersion?: boolean
    evidenceReferenceIds?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    operationSource?: boolean
    operationType?: boolean
    reviewStatus?: boolean
    reviewDecision?: boolean
    reviewerId?: boolean
    reviewedAt?: boolean
    reviewComment?: boolean
    parentEventId?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["qualityAuditEvent"]>

  export type QualityAuditEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    taskId?: boolean
    eventType?: boolean
    uploadBatchId?: boolean
    sourceFileName?: boolean
    sourceSheet?: boolean
    sourceRowNumber?: boolean
    sourceRecordId?: boolean
    originalField?: boolean
    standardField?: boolean
    originalValue?: boolean
    suggestedValue?: boolean
    finalValue?: boolean
    originalCode?: boolean
    standardCode?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    valueSet?: boolean
    mappingRuleId?: boolean
    mappingRuleVersion?: boolean
    evidenceReferenceIds?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    operationSource?: boolean
    operationType?: boolean
    reviewStatus?: boolean
    reviewDecision?: boolean
    reviewerId?: boolean
    reviewedAt?: boolean
    reviewComment?: boolean
    parentEventId?: boolean
    payload?: boolean
    createdAt?: boolean
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["qualityAuditEvent"]>

  export type QualityAuditEventSelectScalar = {
    id?: boolean
    taskId?: boolean
    eventType?: boolean
    uploadBatchId?: boolean
    sourceFileName?: boolean
    sourceSheet?: boolean
    sourceRowNumber?: boolean
    sourceRecordId?: boolean
    originalField?: boolean
    standardField?: boolean
    originalValue?: boolean
    suggestedValue?: boolean
    finalValue?: boolean
    originalCode?: boolean
    standardCode?: boolean
    codeSystem?: boolean
    codeVersion?: boolean
    valueSet?: boolean
    mappingRuleId?: boolean
    mappingRuleVersion?: boolean
    evidenceReferenceIds?: boolean
    sourceDocument?: boolean
    sourceSection?: boolean
    operationSource?: boolean
    operationType?: boolean
    reviewStatus?: boolean
    reviewDecision?: boolean
    reviewerId?: boolean
    reviewedAt?: boolean
    reviewComment?: boolean
    parentEventId?: boolean
    payload?: boolean
    createdAt?: boolean
  }

  export type QualityAuditEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "taskId" | "eventType" | "uploadBatchId" | "sourceFileName" | "sourceSheet" | "sourceRowNumber" | "sourceRecordId" | "originalField" | "standardField" | "originalValue" | "suggestedValue" | "finalValue" | "originalCode" | "standardCode" | "codeSystem" | "codeVersion" | "valueSet" | "mappingRuleId" | "mappingRuleVersion" | "evidenceReferenceIds" | "sourceDocument" | "sourceSection" | "operationSource" | "operationType" | "reviewStatus" | "reviewDecision" | "reviewerId" | "reviewedAt" | "reviewComment" | "parentEventId" | "payload" | "createdAt", ExtArgs["result"]["qualityAuditEvent"]>
  export type QualityAuditEventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }
  export type QualityAuditEventIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }
  export type QualityAuditEventIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    task?: boolean | TravelTaskDefaultArgs<ExtArgs>
  }

  export type $QualityAuditEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "QualityAuditEvent"
    objects: {
      task: Prisma.$TravelTaskPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      taskId: string
      eventType: string
      uploadBatchId: string | null
      sourceFileName: string | null
      sourceSheet: string | null
      sourceRowNumber: number | null
      sourceRecordId: string | null
      originalField: string | null
      standardField: string | null
      originalValue: string | null
      suggestedValue: string | null
      finalValue: string | null
      originalCode: string | null
      standardCode: string | null
      codeSystem: string | null
      codeVersion: string | null
      valueSet: string | null
      mappingRuleId: string | null
      mappingRuleVersion: string | null
      evidenceReferenceIds: Prisma.JsonValue | null
      sourceDocument: string | null
      sourceSection: string | null
      operationSource: string
      operationType: string
      reviewStatus: string
      reviewDecision: string | null
      reviewerId: string | null
      reviewedAt: Date | null
      reviewComment: string | null
      parentEventId: string | null
      payload: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["qualityAuditEvent"]>
    composites: {}
  }

  type QualityAuditEventGetPayload<S extends boolean | null | undefined | QualityAuditEventDefaultArgs> = $Result.GetResult<Prisma.$QualityAuditEventPayload, S>

  type QualityAuditEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<QualityAuditEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: QualityAuditEventCountAggregateInputType | true
    }

  export interface QualityAuditEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['QualityAuditEvent'], meta: { name: 'QualityAuditEvent' } }
    /**
     * Find zero or one QualityAuditEvent that matches the filter.
     * @param {QualityAuditEventFindUniqueArgs} args - Arguments to find a QualityAuditEvent
     * @example
     * // Get one QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QualityAuditEventFindUniqueArgs>(args: SelectSubset<T, QualityAuditEventFindUniqueArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one QualityAuditEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {QualityAuditEventFindUniqueOrThrowArgs} args - Arguments to find a QualityAuditEvent
     * @example
     * // Get one QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QualityAuditEventFindUniqueOrThrowArgs>(args: SelectSubset<T, QualityAuditEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first QualityAuditEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventFindFirstArgs} args - Arguments to find a QualityAuditEvent
     * @example
     * // Get one QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QualityAuditEventFindFirstArgs>(args?: SelectSubset<T, QualityAuditEventFindFirstArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first QualityAuditEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventFindFirstOrThrowArgs} args - Arguments to find a QualityAuditEvent
     * @example
     * // Get one QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QualityAuditEventFindFirstOrThrowArgs>(args?: SelectSubset<T, QualityAuditEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more QualityAuditEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all QualityAuditEvents
     * const qualityAuditEvents = await prisma.qualityAuditEvent.findMany()
     *
     * // Get first 10 QualityAuditEvents
     * const qualityAuditEvents = await prisma.qualityAuditEvent.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const qualityAuditEventWithIdOnly = await prisma.qualityAuditEvent.findMany({ select: { id: true } })
     *
     */
    findMany<T extends QualityAuditEventFindManyArgs>(args?: SelectSubset<T, QualityAuditEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a QualityAuditEvent.
     * @param {QualityAuditEventCreateArgs} args - Arguments to create a QualityAuditEvent.
     * @example
     * // Create one QualityAuditEvent
     * const QualityAuditEvent = await prisma.qualityAuditEvent.create({
     *   data: {
     *     // ... data to create a QualityAuditEvent
     *   }
     * })
     *
     */
    create<T extends QualityAuditEventCreateArgs>(args: SelectSubset<T, QualityAuditEventCreateArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many QualityAuditEvents.
     * @param {QualityAuditEventCreateManyArgs} args - Arguments to create many QualityAuditEvents.
     * @example
     * // Create many QualityAuditEvents
     * const qualityAuditEvent = await prisma.qualityAuditEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends QualityAuditEventCreateManyArgs>(args?: SelectSubset<T, QualityAuditEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many QualityAuditEvents and returns the data saved in the database.
     * @param {QualityAuditEventCreateManyAndReturnArgs} args - Arguments to create many QualityAuditEvents.
     * @example
     * // Create many QualityAuditEvents
     * const qualityAuditEvent = await prisma.qualityAuditEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many QualityAuditEvents and only return the `id`
     * const qualityAuditEventWithIdOnly = await prisma.qualityAuditEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends QualityAuditEventCreateManyAndReturnArgs>(args?: SelectSubset<T, QualityAuditEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a QualityAuditEvent.
     * @param {QualityAuditEventDeleteArgs} args - Arguments to delete one QualityAuditEvent.
     * @example
     * // Delete one QualityAuditEvent
     * const QualityAuditEvent = await prisma.qualityAuditEvent.delete({
     *   where: {
     *     // ... filter to delete one QualityAuditEvent
     *   }
     * })
     *
     */
    delete<T extends QualityAuditEventDeleteArgs>(args: SelectSubset<T, QualityAuditEventDeleteArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one QualityAuditEvent.
     * @param {QualityAuditEventUpdateArgs} args - Arguments to update one QualityAuditEvent.
     * @example
     * // Update one QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends QualityAuditEventUpdateArgs>(args: SelectSubset<T, QualityAuditEventUpdateArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more QualityAuditEvents.
     * @param {QualityAuditEventDeleteManyArgs} args - Arguments to filter QualityAuditEvents to delete.
     * @example
     * // Delete a few QualityAuditEvents
     * const { count } = await prisma.qualityAuditEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends QualityAuditEventDeleteManyArgs>(args?: SelectSubset<T, QualityAuditEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more QualityAuditEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many QualityAuditEvents
     * const qualityAuditEvent = await prisma.qualityAuditEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends QualityAuditEventUpdateManyArgs>(args: SelectSubset<T, QualityAuditEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more QualityAuditEvents and returns the data updated in the database.
     * @param {QualityAuditEventUpdateManyAndReturnArgs} args - Arguments to update many QualityAuditEvents.
     * @example
     * // Update many QualityAuditEvents
     * const qualityAuditEvent = await prisma.qualityAuditEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more QualityAuditEvents and only return the `id`
     * const qualityAuditEventWithIdOnly = await prisma.qualityAuditEvent.updateManyAndReturn({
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
    updateManyAndReturn<T extends QualityAuditEventUpdateManyAndReturnArgs>(args: SelectSubset<T, QualityAuditEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one QualityAuditEvent.
     * @param {QualityAuditEventUpsertArgs} args - Arguments to update or create a QualityAuditEvent.
     * @example
     * // Update or create a QualityAuditEvent
     * const qualityAuditEvent = await prisma.qualityAuditEvent.upsert({
     *   create: {
     *     // ... data to create a QualityAuditEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the QualityAuditEvent we want to update
     *   }
     * })
     */
    upsert<T extends QualityAuditEventUpsertArgs>(args: SelectSubset<T, QualityAuditEventUpsertArgs<ExtArgs>>): Prisma__QualityAuditEventClient<$Result.GetResult<Prisma.$QualityAuditEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of QualityAuditEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventCountArgs} args - Arguments to filter QualityAuditEvents to count.
     * @example
     * // Count the number of QualityAuditEvents
     * const count = await prisma.qualityAuditEvent.count({
     *   where: {
     *     // ... the filter for the QualityAuditEvents we want to count
     *   }
     * })
    **/
    count<T extends QualityAuditEventCountArgs>(
      args?: Subset<T, QualityAuditEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], QualityAuditEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a QualityAuditEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends QualityAuditEventAggregateArgs>(args: Subset<T, QualityAuditEventAggregateArgs>): Prisma.PrismaPromise<GetQualityAuditEventAggregateType<T>>

    /**
     * Group by QualityAuditEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QualityAuditEventGroupByArgs} args - Group by arguments.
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
      T extends QualityAuditEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: QualityAuditEventGroupByArgs['orderBy'] }
        : { orderBy?: QualityAuditEventGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, QualityAuditEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQualityAuditEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the QualityAuditEvent model
   */
  readonly fields: QualityAuditEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for QualityAuditEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__QualityAuditEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the QualityAuditEvent model
   */
  interface QualityAuditEventFieldRefs {
    readonly id: FieldRef<"QualityAuditEvent", 'String'>
    readonly taskId: FieldRef<"QualityAuditEvent", 'String'>
    readonly eventType: FieldRef<"QualityAuditEvent", 'String'>
    readonly uploadBatchId: FieldRef<"QualityAuditEvent", 'String'>
    readonly sourceFileName: FieldRef<"QualityAuditEvent", 'String'>
    readonly sourceSheet: FieldRef<"QualityAuditEvent", 'String'>
    readonly sourceRowNumber: FieldRef<"QualityAuditEvent", 'Int'>
    readonly sourceRecordId: FieldRef<"QualityAuditEvent", 'String'>
    readonly originalField: FieldRef<"QualityAuditEvent", 'String'>
    readonly standardField: FieldRef<"QualityAuditEvent", 'String'>
    readonly originalValue: FieldRef<"QualityAuditEvent", 'String'>
    readonly suggestedValue: FieldRef<"QualityAuditEvent", 'String'>
    readonly finalValue: FieldRef<"QualityAuditEvent", 'String'>
    readonly originalCode: FieldRef<"QualityAuditEvent", 'String'>
    readonly standardCode: FieldRef<"QualityAuditEvent", 'String'>
    readonly codeSystem: FieldRef<"QualityAuditEvent", 'String'>
    readonly codeVersion: FieldRef<"QualityAuditEvent", 'String'>
    readonly valueSet: FieldRef<"QualityAuditEvent", 'String'>
    readonly mappingRuleId: FieldRef<"QualityAuditEvent", 'String'>
    readonly mappingRuleVersion: FieldRef<"QualityAuditEvent", 'String'>
    readonly evidenceReferenceIds: FieldRef<"QualityAuditEvent", 'Json'>
    readonly sourceDocument: FieldRef<"QualityAuditEvent", 'String'>
    readonly sourceSection: FieldRef<"QualityAuditEvent", 'String'>
    readonly operationSource: FieldRef<"QualityAuditEvent", 'String'>
    readonly operationType: FieldRef<"QualityAuditEvent", 'String'>
    readonly reviewStatus: FieldRef<"QualityAuditEvent", 'String'>
    readonly reviewDecision: FieldRef<"QualityAuditEvent", 'String'>
    readonly reviewerId: FieldRef<"QualityAuditEvent", 'String'>
    readonly reviewedAt: FieldRef<"QualityAuditEvent", 'DateTime'>
    readonly reviewComment: FieldRef<"QualityAuditEvent", 'String'>
    readonly parentEventId: FieldRef<"QualityAuditEvent", 'String'>
    readonly payload: FieldRef<"QualityAuditEvent", 'Json'>
    readonly createdAt: FieldRef<"QualityAuditEvent", 'DateTime'>
  }


  // Custom InputTypes
  /**
   * QualityAuditEvent findUnique
   */
  export type QualityAuditEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter, which QualityAuditEvent to fetch.
     */
    where: QualityAuditEventWhereUniqueInput
  }

  /**
   * QualityAuditEvent findUniqueOrThrow
   */
  export type QualityAuditEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter, which QualityAuditEvent to fetch.
     */
    where: QualityAuditEventWhereUniqueInput
  }

  /**
   * QualityAuditEvent findFirst
   */
  export type QualityAuditEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter, which QualityAuditEvent to fetch.
     */
    where?: QualityAuditEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QualityAuditEvents to fetch.
     */
    orderBy?: QualityAuditEventOrderByWithRelationInput | QualityAuditEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QualityAuditEvents.
     */
    cursor?: QualityAuditEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QualityAuditEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QualityAuditEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QualityAuditEvents.
     */
    distinct?: QualityAuditEventScalarFieldEnum | QualityAuditEventScalarFieldEnum[]
  }

  /**
   * QualityAuditEvent findFirstOrThrow
   */
  export type QualityAuditEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter, which QualityAuditEvent to fetch.
     */
    where?: QualityAuditEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QualityAuditEvents to fetch.
     */
    orderBy?: QualityAuditEventOrderByWithRelationInput | QualityAuditEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for QualityAuditEvents.
     */
    cursor?: QualityAuditEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QualityAuditEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QualityAuditEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of QualityAuditEvents.
     */
    distinct?: QualityAuditEventScalarFieldEnum | QualityAuditEventScalarFieldEnum[]
  }

  /**
   * QualityAuditEvent findMany
   */
  export type QualityAuditEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter, which QualityAuditEvents to fetch.
     */
    where?: QualityAuditEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of QualityAuditEvents to fetch.
     */
    orderBy?: QualityAuditEventOrderByWithRelationInput | QualityAuditEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing QualityAuditEvents.
     */
    cursor?: QualityAuditEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` QualityAuditEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` QualityAuditEvents.
     */
    skip?: number
    distinct?: QualityAuditEventScalarFieldEnum | QualityAuditEventScalarFieldEnum[]
  }

  /**
   * QualityAuditEvent create
   */
  export type QualityAuditEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * The data needed to create a QualityAuditEvent.
     */
    data: XOR<QualityAuditEventCreateInput, QualityAuditEventUncheckedCreateInput>
  }

  /**
   * QualityAuditEvent createMany
   */
  export type QualityAuditEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many QualityAuditEvents.
     */
    data: QualityAuditEventCreateManyInput | QualityAuditEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * QualityAuditEvent createManyAndReturn
   */
  export type QualityAuditEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * The data used to create many QualityAuditEvents.
     */
    data: QualityAuditEventCreateManyInput | QualityAuditEventCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * QualityAuditEvent update
   */
  export type QualityAuditEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * The data needed to update a QualityAuditEvent.
     */
    data: XOR<QualityAuditEventUpdateInput, QualityAuditEventUncheckedUpdateInput>
    /**
     * Choose, which QualityAuditEvent to update.
     */
    where: QualityAuditEventWhereUniqueInput
  }

  /**
   * QualityAuditEvent updateMany
   */
  export type QualityAuditEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update QualityAuditEvents.
     */
    data: XOR<QualityAuditEventUpdateManyMutationInput, QualityAuditEventUncheckedUpdateManyInput>
    /**
     * Filter which QualityAuditEvents to update
     */
    where?: QualityAuditEventWhereInput
    /**
     * Limit how many QualityAuditEvents to update.
     */
    limit?: number
  }

  /**
   * QualityAuditEvent updateManyAndReturn
   */
  export type QualityAuditEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * The data used to update QualityAuditEvents.
     */
    data: XOR<QualityAuditEventUpdateManyMutationInput, QualityAuditEventUncheckedUpdateManyInput>
    /**
     * Filter which QualityAuditEvents to update
     */
    where?: QualityAuditEventWhereInput
    /**
     * Limit how many QualityAuditEvents to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * QualityAuditEvent upsert
   */
  export type QualityAuditEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * The filter to search for the QualityAuditEvent to update in case it exists.
     */
    where: QualityAuditEventWhereUniqueInput
    /**
     * In case the QualityAuditEvent found by the `where` argument doesn't exist, create a new QualityAuditEvent with this data.
     */
    create: XOR<QualityAuditEventCreateInput, QualityAuditEventUncheckedCreateInput>
    /**
     * In case the QualityAuditEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<QualityAuditEventUpdateInput, QualityAuditEventUncheckedUpdateInput>
  }

  /**
   * QualityAuditEvent delete
   */
  export type QualityAuditEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
    /**
     * Filter which QualityAuditEvent to delete.
     */
    where: QualityAuditEventWhereUniqueInput
  }

  /**
   * QualityAuditEvent deleteMany
   */
  export type QualityAuditEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QualityAuditEvents to delete
     */
    where?: QualityAuditEventWhereInput
    /**
     * Limit how many QualityAuditEvents to delete.
     */
    limit?: number
  }

  /**
   * QualityAuditEvent without action
   */
  export type QualityAuditEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QualityAuditEvent
     */
    select?: QualityAuditEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the QualityAuditEvent
     */
    omit?: QualityAuditEventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QualityAuditEventInclude<ExtArgs> | null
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


  export const FieldGovernanceRuleScalarFieldEnum: {
    id: 'id',
    enName: 'enName',
    zhName: 'zhName',
    significance: 'significance',
    errorRange: 'errorRange',
    exceptionRange: 'exceptionRange',
    normalRange: 'normalRange',
    suggestion: 'suggestion',
    errorExpression: 'errorExpression',
    exceptionExpression: 'exceptionExpression',
    normalExpression: 'normalExpression',
    suggestionValue: 'suggestionValue',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FieldGovernanceRuleScalarFieldEnum = (typeof FieldGovernanceRuleScalarFieldEnum)[keyof typeof FieldGovernanceRuleScalarFieldEnum]


  export const ReferenceRuleScalarFieldEnum: {
    id: 'id',
    ruleId: 'ruleId',
    domain: 'domain',
    canonicalField: 'canonicalField',
    fieldZhName: 'fieldZhName',
    fieldGroup: 'fieldGroup',
    ruleCategory: 'ruleCategory',
    ruleType: 'ruleType',
    originalValue: 'originalValue',
    standardValue: 'standardValue',
    standardMeaning: 'standardMeaning',
    code: 'code',
    codeSystem: 'codeSystem',
    codeVersion: 'codeVersion',
    sourceName: 'sourceName',
    sourceDocument: 'sourceDocument',
    sourceSection: 'sourceSection',
    severity: 'severity',
    severityBasis: 'severityBasis',
    suggestedAction: 'suggestedAction',
    requiresReview: 'requiresReview',
    aliases: 'aliases',
    evidence: 'evidence',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ReferenceRuleScalarFieldEnum = (typeof ReferenceRuleScalarFieldEnum)[keyof typeof ReferenceRuleScalarFieldEnum]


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


  export const QualityAuditEventScalarFieldEnum: {
    id: 'id',
    taskId: 'taskId',
    eventType: 'eventType',
    uploadBatchId: 'uploadBatchId',
    sourceFileName: 'sourceFileName',
    sourceSheet: 'sourceSheet',
    sourceRowNumber: 'sourceRowNumber',
    sourceRecordId: 'sourceRecordId',
    originalField: 'originalField',
    standardField: 'standardField',
    originalValue: 'originalValue',
    suggestedValue: 'suggestedValue',
    finalValue: 'finalValue',
    originalCode: 'originalCode',
    standardCode: 'standardCode',
    codeSystem: 'codeSystem',
    codeVersion: 'codeVersion',
    valueSet: 'valueSet',
    mappingRuleId: 'mappingRuleId',
    mappingRuleVersion: 'mappingRuleVersion',
    evidenceReferenceIds: 'evidenceReferenceIds',
    sourceDocument: 'sourceDocument',
    sourceSection: 'sourceSection',
    operationSource: 'operationSource',
    operationType: 'operationType',
    reviewStatus: 'reviewStatus',
    reviewDecision: 'reviewDecision',
    reviewerId: 'reviewerId',
    reviewedAt: 'reviewedAt',
    reviewComment: 'reviewComment',
    parentEventId: 'parentEventId',
    payload: 'payload',
    createdAt: 'createdAt'
  };

  export type QualityAuditEventScalarFieldEnum = (typeof QualityAuditEventScalarFieldEnum)[keyof typeof QualityAuditEventScalarFieldEnum]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>



  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>



  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>



  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>



  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>



  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>



  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>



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

  export type FieldGovernanceRuleWhereInput = {
    AND?: FieldGovernanceRuleWhereInput | FieldGovernanceRuleWhereInput[]
    OR?: FieldGovernanceRuleWhereInput[]
    NOT?: FieldGovernanceRuleWhereInput | FieldGovernanceRuleWhereInput[]
    id?: IntFilter<"FieldGovernanceRule"> | number
    enName?: StringFilter<"FieldGovernanceRule"> | string
    zhName?: StringFilter<"FieldGovernanceRule"> | string
    significance?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    errorRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    exceptionRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    normalRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    suggestion?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    errorExpression?: StringFilter<"FieldGovernanceRule"> | string
    exceptionExpression?: StringFilter<"FieldGovernanceRule"> | string
    normalExpression?: StringFilter<"FieldGovernanceRule"> | string
    suggestionValue?: StringFilter<"FieldGovernanceRule"> | string
    createdAt?: DateTimeFilter<"FieldGovernanceRule"> | Date | string
    updatedAt?: DateTimeFilter<"FieldGovernanceRule"> | Date | string
  }

  export type FieldGovernanceRuleOrderByWithRelationInput = {
    id?: SortOrder
    enName?: SortOrder
    zhName?: SortOrder
    significance?: SortOrderInput | SortOrder
    errorRange?: SortOrderInput | SortOrder
    exceptionRange?: SortOrderInput | SortOrder
    normalRange?: SortOrderInput | SortOrder
    suggestion?: SortOrderInput | SortOrder
    errorExpression?: SortOrder
    exceptionExpression?: SortOrder
    normalExpression?: SortOrder
    suggestionValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FieldGovernanceRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    enName?: string
    AND?: FieldGovernanceRuleWhereInput | FieldGovernanceRuleWhereInput[]
    OR?: FieldGovernanceRuleWhereInput[]
    NOT?: FieldGovernanceRuleWhereInput | FieldGovernanceRuleWhereInput[]
    zhName?: StringFilter<"FieldGovernanceRule"> | string
    significance?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    errorRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    exceptionRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    normalRange?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    suggestion?: StringNullableFilter<"FieldGovernanceRule"> | string | null
    errorExpression?: StringFilter<"FieldGovernanceRule"> | string
    exceptionExpression?: StringFilter<"FieldGovernanceRule"> | string
    normalExpression?: StringFilter<"FieldGovernanceRule"> | string
    suggestionValue?: StringFilter<"FieldGovernanceRule"> | string
    createdAt?: DateTimeFilter<"FieldGovernanceRule"> | Date | string
    updatedAt?: DateTimeFilter<"FieldGovernanceRule"> | Date | string
  }, "id" | "enName">

  export type FieldGovernanceRuleOrderByWithAggregationInput = {
    id?: SortOrder
    enName?: SortOrder
    zhName?: SortOrder
    significance?: SortOrderInput | SortOrder
    errorRange?: SortOrderInput | SortOrder
    exceptionRange?: SortOrderInput | SortOrder
    normalRange?: SortOrderInput | SortOrder
    suggestion?: SortOrderInput | SortOrder
    errorExpression?: SortOrder
    exceptionExpression?: SortOrder
    normalExpression?: SortOrder
    suggestionValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FieldGovernanceRuleCountOrderByAggregateInput
    _avg?: FieldGovernanceRuleAvgOrderByAggregateInput
    _max?: FieldGovernanceRuleMaxOrderByAggregateInput
    _min?: FieldGovernanceRuleMinOrderByAggregateInput
    _sum?: FieldGovernanceRuleSumOrderByAggregateInput
  }

  export type FieldGovernanceRuleScalarWhereWithAggregatesInput = {
    AND?: FieldGovernanceRuleScalarWhereWithAggregatesInput | FieldGovernanceRuleScalarWhereWithAggregatesInput[]
    OR?: FieldGovernanceRuleScalarWhereWithAggregatesInput[]
    NOT?: FieldGovernanceRuleScalarWhereWithAggregatesInput | FieldGovernanceRuleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FieldGovernanceRule"> | number
    enName?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    zhName?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    significance?: StringNullableWithAggregatesFilter<"FieldGovernanceRule"> | string | null
    errorRange?: StringNullableWithAggregatesFilter<"FieldGovernanceRule"> | string | null
    exceptionRange?: StringNullableWithAggregatesFilter<"FieldGovernanceRule"> | string | null
    normalRange?: StringNullableWithAggregatesFilter<"FieldGovernanceRule"> | string | null
    suggestion?: StringNullableWithAggregatesFilter<"FieldGovernanceRule"> | string | null
    errorExpression?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    exceptionExpression?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    normalExpression?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    suggestionValue?: StringWithAggregatesFilter<"FieldGovernanceRule"> | string
    createdAt?: DateTimeWithAggregatesFilter<"FieldGovernanceRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FieldGovernanceRule"> | Date | string
  }

  export type ReferenceRuleWhereInput = {
    AND?: ReferenceRuleWhereInput | ReferenceRuleWhereInput[]
    OR?: ReferenceRuleWhereInput[]
    NOT?: ReferenceRuleWhereInput | ReferenceRuleWhereInput[]
    id?: UuidFilter<"ReferenceRule"> | string
    ruleId?: StringFilter<"ReferenceRule"> | string
    domain?: StringFilter<"ReferenceRule"> | string
    canonicalField?: StringFilter<"ReferenceRule"> | string
    fieldZhName?: StringNullableFilter<"ReferenceRule"> | string | null
    fieldGroup?: StringNullableFilter<"ReferenceRule"> | string | null
    ruleCategory?: StringNullableFilter<"ReferenceRule"> | string | null
    ruleType?: StringNullableFilter<"ReferenceRule"> | string | null
    originalValue?: StringNullableFilter<"ReferenceRule"> | string | null
    standardValue?: StringNullableFilter<"ReferenceRule"> | string | null
    standardMeaning?: StringNullableFilter<"ReferenceRule"> | string | null
    code?: StringNullableFilter<"ReferenceRule"> | string | null
    codeSystem?: StringNullableFilter<"ReferenceRule"> | string | null
    codeVersion?: StringNullableFilter<"ReferenceRule"> | string | null
    sourceName?: StringFilter<"ReferenceRule"> | string
    sourceDocument?: StringNullableFilter<"ReferenceRule"> | string | null
    sourceSection?: StringNullableFilter<"ReferenceRule"> | string | null
    severity?: StringNullableFilter<"ReferenceRule"> | string | null
    severityBasis?: StringNullableFilter<"ReferenceRule"> | string | null
    suggestedAction?: StringNullableFilter<"ReferenceRule"> | string | null
    requiresReview?: BoolFilter<"ReferenceRule"> | boolean
    aliases?: JsonNullableFilter<"ReferenceRule">
    evidence?: StringNullableFilter<"ReferenceRule"> | string | null
    createdAt?: DateTimeFilter<"ReferenceRule"> | Date | string
    updatedAt?: DateTimeFilter<"ReferenceRule"> | Date | string
  }

  export type ReferenceRuleOrderByWithRelationInput = {
    id?: SortOrder
    ruleId?: SortOrder
    domain?: SortOrder
    canonicalField?: SortOrder
    fieldZhName?: SortOrderInput | SortOrder
    fieldGroup?: SortOrderInput | SortOrder
    ruleCategory?: SortOrderInput | SortOrder
    ruleType?: SortOrderInput | SortOrder
    originalValue?: SortOrderInput | SortOrder
    standardValue?: SortOrderInput | SortOrder
    standardMeaning?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
    codeSystem?: SortOrderInput | SortOrder
    codeVersion?: SortOrderInput | SortOrder
    sourceName?: SortOrder
    sourceDocument?: SortOrderInput | SortOrder
    sourceSection?: SortOrderInput | SortOrder
    severity?: SortOrderInput | SortOrder
    severityBasis?: SortOrderInput | SortOrder
    suggestedAction?: SortOrderInput | SortOrder
    requiresReview?: SortOrder
    aliases?: SortOrderInput | SortOrder
    evidence?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferenceRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    ruleId?: string
    AND?: ReferenceRuleWhereInput | ReferenceRuleWhereInput[]
    OR?: ReferenceRuleWhereInput[]
    NOT?: ReferenceRuleWhereInput | ReferenceRuleWhereInput[]
    domain?: StringFilter<"ReferenceRule"> | string
    canonicalField?: StringFilter<"ReferenceRule"> | string
    fieldZhName?: StringNullableFilter<"ReferenceRule"> | string | null
    fieldGroup?: StringNullableFilter<"ReferenceRule"> | string | null
    ruleCategory?: StringNullableFilter<"ReferenceRule"> | string | null
    ruleType?: StringNullableFilter<"ReferenceRule"> | string | null
    originalValue?: StringNullableFilter<"ReferenceRule"> | string | null
    standardValue?: StringNullableFilter<"ReferenceRule"> | string | null
    standardMeaning?: StringNullableFilter<"ReferenceRule"> | string | null
    code?: StringNullableFilter<"ReferenceRule"> | string | null
    codeSystem?: StringNullableFilter<"ReferenceRule"> | string | null
    codeVersion?: StringNullableFilter<"ReferenceRule"> | string | null
    sourceName?: StringFilter<"ReferenceRule"> | string
    sourceDocument?: StringNullableFilter<"ReferenceRule"> | string | null
    sourceSection?: StringNullableFilter<"ReferenceRule"> | string | null
    severity?: StringNullableFilter<"ReferenceRule"> | string | null
    severityBasis?: StringNullableFilter<"ReferenceRule"> | string | null
    suggestedAction?: StringNullableFilter<"ReferenceRule"> | string | null
    requiresReview?: BoolFilter<"ReferenceRule"> | boolean
    aliases?: JsonNullableFilter<"ReferenceRule">
    evidence?: StringNullableFilter<"ReferenceRule"> | string | null
    createdAt?: DateTimeFilter<"ReferenceRule"> | Date | string
    updatedAt?: DateTimeFilter<"ReferenceRule"> | Date | string
  }, "id" | "ruleId">

  export type ReferenceRuleOrderByWithAggregationInput = {
    id?: SortOrder
    ruleId?: SortOrder
    domain?: SortOrder
    canonicalField?: SortOrder
    fieldZhName?: SortOrderInput | SortOrder
    fieldGroup?: SortOrderInput | SortOrder
    ruleCategory?: SortOrderInput | SortOrder
    ruleType?: SortOrderInput | SortOrder
    originalValue?: SortOrderInput | SortOrder
    standardValue?: SortOrderInput | SortOrder
    standardMeaning?: SortOrderInput | SortOrder
    code?: SortOrderInput | SortOrder
    codeSystem?: SortOrderInput | SortOrder
    codeVersion?: SortOrderInput | SortOrder
    sourceName?: SortOrder
    sourceDocument?: SortOrderInput | SortOrder
    sourceSection?: SortOrderInput | SortOrder
    severity?: SortOrderInput | SortOrder
    severityBasis?: SortOrderInput | SortOrder
    suggestedAction?: SortOrderInput | SortOrder
    requiresReview?: SortOrder
    aliases?: SortOrderInput | SortOrder
    evidence?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ReferenceRuleCountOrderByAggregateInput
    _max?: ReferenceRuleMaxOrderByAggregateInput
    _min?: ReferenceRuleMinOrderByAggregateInput
  }

  export type ReferenceRuleScalarWhereWithAggregatesInput = {
    AND?: ReferenceRuleScalarWhereWithAggregatesInput | ReferenceRuleScalarWhereWithAggregatesInput[]
    OR?: ReferenceRuleScalarWhereWithAggregatesInput[]
    NOT?: ReferenceRuleScalarWhereWithAggregatesInput | ReferenceRuleScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ReferenceRule"> | string
    ruleId?: StringWithAggregatesFilter<"ReferenceRule"> | string
    domain?: StringWithAggregatesFilter<"ReferenceRule"> | string
    canonicalField?: StringWithAggregatesFilter<"ReferenceRule"> | string
    fieldZhName?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    fieldGroup?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    ruleCategory?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    ruleType?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    originalValue?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    standardValue?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    standardMeaning?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    code?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    codeSystem?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    codeVersion?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    sourceName?: StringWithAggregatesFilter<"ReferenceRule"> | string
    sourceDocument?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    sourceSection?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    severity?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    severityBasis?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    suggestedAction?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    requiresReview?: BoolWithAggregatesFilter<"ReferenceRule"> | boolean
    aliases?: JsonNullableWithAggregatesFilter<"ReferenceRule">
    evidence?: StringNullableWithAggregatesFilter<"ReferenceRule"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ReferenceRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ReferenceRule"> | Date | string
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
    qualityAuditEvents?: QualityAuditEventListRelationFilter
  }

  export type TravelTaskOrderByWithRelationInput = {
    id?: SortOrder
    userInput?: SortOrder
    status?: SortOrder
    destination?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    logs?: TravelTaskLogOrderByRelationAggregateInput
    qualityAuditEvents?: QualityAuditEventOrderByRelationAggregateInput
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
    qualityAuditEvents?: QualityAuditEventListRelationFilter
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

  export type QualityAuditEventWhereInput = {
    AND?: QualityAuditEventWhereInput | QualityAuditEventWhereInput[]
    OR?: QualityAuditEventWhereInput[]
    NOT?: QualityAuditEventWhereInput | QualityAuditEventWhereInput[]
    id?: UuidFilter<"QualityAuditEvent"> | string
    taskId?: UuidFilter<"QualityAuditEvent"> | string
    eventType?: StringFilter<"QualityAuditEvent"> | string
    uploadBatchId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceFileName?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSheet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceRowNumber?: IntNullableFilter<"QualityAuditEvent"> | number | null
    sourceRecordId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    suggestedValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    finalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeSystem?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    valueSet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    evidenceReferenceIds?: JsonNullableFilter<"QualityAuditEvent">
    sourceDocument?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSection?: StringNullableFilter<"QualityAuditEvent"> | string | null
    operationSource?: StringFilter<"QualityAuditEvent"> | string
    operationType?: StringFilter<"QualityAuditEvent"> | string
    reviewStatus?: StringFilter<"QualityAuditEvent"> | string
    reviewDecision?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewerId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewedAt?: DateTimeNullableFilter<"QualityAuditEvent"> | Date | string | null
    reviewComment?: StringNullableFilter<"QualityAuditEvent"> | string | null
    parentEventId?: UuidNullableFilter<"QualityAuditEvent"> | string | null
    payload?: JsonNullableFilter<"QualityAuditEvent">
    createdAt?: DateTimeFilter<"QualityAuditEvent"> | Date | string
    task?: XOR<TravelTaskScalarRelationFilter, TravelTaskWhereInput>
  }

  export type QualityAuditEventOrderByWithRelationInput = {
    id?: SortOrder
    taskId?: SortOrder
    eventType?: SortOrder
    uploadBatchId?: SortOrderInput | SortOrder
    sourceFileName?: SortOrderInput | SortOrder
    sourceSheet?: SortOrderInput | SortOrder
    sourceRowNumber?: SortOrderInput | SortOrder
    sourceRecordId?: SortOrderInput | SortOrder
    originalField?: SortOrderInput | SortOrder
    standardField?: SortOrderInput | SortOrder
    originalValue?: SortOrderInput | SortOrder
    suggestedValue?: SortOrderInput | SortOrder
    finalValue?: SortOrderInput | SortOrder
    originalCode?: SortOrderInput | SortOrder
    standardCode?: SortOrderInput | SortOrder
    codeSystem?: SortOrderInput | SortOrder
    codeVersion?: SortOrderInput | SortOrder
    valueSet?: SortOrderInput | SortOrder
    mappingRuleId?: SortOrderInput | SortOrder
    mappingRuleVersion?: SortOrderInput | SortOrder
    evidenceReferenceIds?: SortOrderInput | SortOrder
    sourceDocument?: SortOrderInput | SortOrder
    sourceSection?: SortOrderInput | SortOrder
    operationSource?: SortOrder
    operationType?: SortOrder
    reviewStatus?: SortOrder
    reviewDecision?: SortOrderInput | SortOrder
    reviewerId?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    reviewComment?: SortOrderInput | SortOrder
    parentEventId?: SortOrderInput | SortOrder
    payload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    task?: TravelTaskOrderByWithRelationInput
  }

  export type QualityAuditEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: QualityAuditEventWhereInput | QualityAuditEventWhereInput[]
    OR?: QualityAuditEventWhereInput[]
    NOT?: QualityAuditEventWhereInput | QualityAuditEventWhereInput[]
    taskId?: UuidFilter<"QualityAuditEvent"> | string
    eventType?: StringFilter<"QualityAuditEvent"> | string
    uploadBatchId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceFileName?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSheet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceRowNumber?: IntNullableFilter<"QualityAuditEvent"> | number | null
    sourceRecordId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    suggestedValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    finalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeSystem?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    valueSet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    evidenceReferenceIds?: JsonNullableFilter<"QualityAuditEvent">
    sourceDocument?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSection?: StringNullableFilter<"QualityAuditEvent"> | string | null
    operationSource?: StringFilter<"QualityAuditEvent"> | string
    operationType?: StringFilter<"QualityAuditEvent"> | string
    reviewStatus?: StringFilter<"QualityAuditEvent"> | string
    reviewDecision?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewerId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewedAt?: DateTimeNullableFilter<"QualityAuditEvent"> | Date | string | null
    reviewComment?: StringNullableFilter<"QualityAuditEvent"> | string | null
    parentEventId?: UuidNullableFilter<"QualityAuditEvent"> | string | null
    payload?: JsonNullableFilter<"QualityAuditEvent">
    createdAt?: DateTimeFilter<"QualityAuditEvent"> | Date | string
    task?: XOR<TravelTaskScalarRelationFilter, TravelTaskWhereInput>
  }, "id">

  export type QualityAuditEventOrderByWithAggregationInput = {
    id?: SortOrder
    taskId?: SortOrder
    eventType?: SortOrder
    uploadBatchId?: SortOrderInput | SortOrder
    sourceFileName?: SortOrderInput | SortOrder
    sourceSheet?: SortOrderInput | SortOrder
    sourceRowNumber?: SortOrderInput | SortOrder
    sourceRecordId?: SortOrderInput | SortOrder
    originalField?: SortOrderInput | SortOrder
    standardField?: SortOrderInput | SortOrder
    originalValue?: SortOrderInput | SortOrder
    suggestedValue?: SortOrderInput | SortOrder
    finalValue?: SortOrderInput | SortOrder
    originalCode?: SortOrderInput | SortOrder
    standardCode?: SortOrderInput | SortOrder
    codeSystem?: SortOrderInput | SortOrder
    codeVersion?: SortOrderInput | SortOrder
    valueSet?: SortOrderInput | SortOrder
    mappingRuleId?: SortOrderInput | SortOrder
    mappingRuleVersion?: SortOrderInput | SortOrder
    evidenceReferenceIds?: SortOrderInput | SortOrder
    sourceDocument?: SortOrderInput | SortOrder
    sourceSection?: SortOrderInput | SortOrder
    operationSource?: SortOrder
    operationType?: SortOrder
    reviewStatus?: SortOrder
    reviewDecision?: SortOrderInput | SortOrder
    reviewerId?: SortOrderInput | SortOrder
    reviewedAt?: SortOrderInput | SortOrder
    reviewComment?: SortOrderInput | SortOrder
    parentEventId?: SortOrderInput | SortOrder
    payload?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: QualityAuditEventCountOrderByAggregateInput
    _avg?: QualityAuditEventAvgOrderByAggregateInput
    _max?: QualityAuditEventMaxOrderByAggregateInput
    _min?: QualityAuditEventMinOrderByAggregateInput
    _sum?: QualityAuditEventSumOrderByAggregateInput
  }

  export type QualityAuditEventScalarWhereWithAggregatesInput = {
    AND?: QualityAuditEventScalarWhereWithAggregatesInput | QualityAuditEventScalarWhereWithAggregatesInput[]
    OR?: QualityAuditEventScalarWhereWithAggregatesInput[]
    NOT?: QualityAuditEventScalarWhereWithAggregatesInput | QualityAuditEventScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"QualityAuditEvent"> | string
    taskId?: UuidWithAggregatesFilter<"QualityAuditEvent"> | string
    eventType?: StringWithAggregatesFilter<"QualityAuditEvent"> | string
    uploadBatchId?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    sourceFileName?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    sourceSheet?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    sourceRowNumber?: IntNullableWithAggregatesFilter<"QualityAuditEvent"> | number | null
    sourceRecordId?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    originalField?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    standardField?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    originalValue?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    suggestedValue?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    finalValue?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    originalCode?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    standardCode?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    codeSystem?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    codeVersion?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    valueSet?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    mappingRuleId?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    mappingRuleVersion?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    evidenceReferenceIds?: JsonNullableWithAggregatesFilter<"QualityAuditEvent">
    sourceDocument?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    sourceSection?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    operationSource?: StringWithAggregatesFilter<"QualityAuditEvent"> | string
    operationType?: StringWithAggregatesFilter<"QualityAuditEvent"> | string
    reviewStatus?: StringWithAggregatesFilter<"QualityAuditEvent"> | string
    reviewDecision?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    reviewerId?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    reviewedAt?: DateTimeNullableWithAggregatesFilter<"QualityAuditEvent"> | Date | string | null
    reviewComment?: StringNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    parentEventId?: UuidNullableWithAggregatesFilter<"QualityAuditEvent"> | string | null
    payload?: JsonNullableWithAggregatesFilter<"QualityAuditEvent">
    createdAt?: DateTimeWithAggregatesFilter<"QualityAuditEvent"> | Date | string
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

  export type FieldGovernanceRuleCreateInput = {
    enName: string
    zhName: string
    significance?: string | null
    errorRange?: string | null
    exceptionRange?: string | null
    normalRange?: string | null
    suggestion?: string | null
    errorExpression?: string
    exceptionExpression?: string
    normalExpression?: string
    suggestionValue?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FieldGovernanceRuleUncheckedCreateInput = {
    id?: number
    enName: string
    zhName: string
    significance?: string | null
    errorRange?: string | null
    exceptionRange?: string | null
    normalRange?: string | null
    suggestion?: string | null
    errorExpression?: string
    exceptionExpression?: string
    normalExpression?: string
    suggestionValue?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FieldGovernanceRuleUpdateInput = {
    enName?: StringFieldUpdateOperationsInput | string
    zhName?: StringFieldUpdateOperationsInput | string
    significance?: NullableStringFieldUpdateOperationsInput | string | null
    errorRange?: NullableStringFieldUpdateOperationsInput | string | null
    exceptionRange?: NullableStringFieldUpdateOperationsInput | string | null
    normalRange?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    errorExpression?: StringFieldUpdateOperationsInput | string
    exceptionExpression?: StringFieldUpdateOperationsInput | string
    normalExpression?: StringFieldUpdateOperationsInput | string
    suggestionValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldGovernanceRuleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    enName?: StringFieldUpdateOperationsInput | string
    zhName?: StringFieldUpdateOperationsInput | string
    significance?: NullableStringFieldUpdateOperationsInput | string | null
    errorRange?: NullableStringFieldUpdateOperationsInput | string | null
    exceptionRange?: NullableStringFieldUpdateOperationsInput | string | null
    normalRange?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    errorExpression?: StringFieldUpdateOperationsInput | string
    exceptionExpression?: StringFieldUpdateOperationsInput | string
    normalExpression?: StringFieldUpdateOperationsInput | string
    suggestionValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldGovernanceRuleCreateManyInput = {
    id?: number
    enName: string
    zhName: string
    significance?: string | null
    errorRange?: string | null
    exceptionRange?: string | null
    normalRange?: string | null
    suggestion?: string | null
    errorExpression?: string
    exceptionExpression?: string
    normalExpression?: string
    suggestionValue?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FieldGovernanceRuleUpdateManyMutationInput = {
    enName?: StringFieldUpdateOperationsInput | string
    zhName?: StringFieldUpdateOperationsInput | string
    significance?: NullableStringFieldUpdateOperationsInput | string | null
    errorRange?: NullableStringFieldUpdateOperationsInput | string | null
    exceptionRange?: NullableStringFieldUpdateOperationsInput | string | null
    normalRange?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    errorExpression?: StringFieldUpdateOperationsInput | string
    exceptionExpression?: StringFieldUpdateOperationsInput | string
    normalExpression?: StringFieldUpdateOperationsInput | string
    suggestionValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FieldGovernanceRuleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    enName?: StringFieldUpdateOperationsInput | string
    zhName?: StringFieldUpdateOperationsInput | string
    significance?: NullableStringFieldUpdateOperationsInput | string | null
    errorRange?: NullableStringFieldUpdateOperationsInput | string | null
    exceptionRange?: NullableStringFieldUpdateOperationsInput | string | null
    normalRange?: NullableStringFieldUpdateOperationsInput | string | null
    suggestion?: NullableStringFieldUpdateOperationsInput | string | null
    errorExpression?: StringFieldUpdateOperationsInput | string
    exceptionExpression?: StringFieldUpdateOperationsInput | string
    normalExpression?: StringFieldUpdateOperationsInput | string
    suggestionValue?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferenceRuleCreateInput = {
    id?: string
    ruleId: string
    domain?: string
    canonicalField: string
    fieldZhName?: string | null
    fieldGroup?: string | null
    ruleCategory?: string | null
    ruleType?: string | null
    originalValue?: string | null
    standardValue?: string | null
    standardMeaning?: string | null
    code?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    sourceName: string
    sourceDocument?: string | null
    sourceSection?: string | null
    severity?: string | null
    severityBasis?: string | null
    suggestedAction?: string | null
    requiresReview?: boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferenceRuleUncheckedCreateInput = {
    id?: string
    ruleId: string
    domain?: string
    canonicalField: string
    fieldZhName?: string | null
    fieldGroup?: string | null
    ruleCategory?: string | null
    ruleType?: string | null
    originalValue?: string | null
    standardValue?: string | null
    standardMeaning?: string | null
    code?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    sourceName: string
    sourceDocument?: string | null
    sourceSection?: string | null
    severity?: string | null
    severityBasis?: string | null
    suggestedAction?: string | null
    requiresReview?: boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferenceRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    canonicalField?: StringFieldUpdateOperationsInput | string
    fieldZhName?: NullableStringFieldUpdateOperationsInput | string | null
    fieldGroup?: NullableStringFieldUpdateOperationsInput | string | null
    ruleCategory?: NullableStringFieldUpdateOperationsInput | string | null
    ruleType?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardMeaning?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    sourceName?: StringFieldUpdateOperationsInput | string
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    severity?: NullableStringFieldUpdateOperationsInput | string | null
    severityBasis?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedAction?: NullableStringFieldUpdateOperationsInput | string | null
    requiresReview?: BoolFieldUpdateOperationsInput | boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferenceRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    canonicalField?: StringFieldUpdateOperationsInput | string
    fieldZhName?: NullableStringFieldUpdateOperationsInput | string | null
    fieldGroup?: NullableStringFieldUpdateOperationsInput | string | null
    ruleCategory?: NullableStringFieldUpdateOperationsInput | string | null
    ruleType?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardMeaning?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    sourceName?: StringFieldUpdateOperationsInput | string
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    severity?: NullableStringFieldUpdateOperationsInput | string | null
    severityBasis?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedAction?: NullableStringFieldUpdateOperationsInput | string | null
    requiresReview?: BoolFieldUpdateOperationsInput | boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferenceRuleCreateManyInput = {
    id?: string
    ruleId: string
    domain?: string
    canonicalField: string
    fieldZhName?: string | null
    fieldGroup?: string | null
    ruleCategory?: string | null
    ruleType?: string | null
    originalValue?: string | null
    standardValue?: string | null
    standardMeaning?: string | null
    code?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    sourceName: string
    sourceDocument?: string | null
    sourceSection?: string | null
    severity?: string | null
    severityBasis?: string | null
    suggestedAction?: string | null
    requiresReview?: boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferenceRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    canonicalField?: StringFieldUpdateOperationsInput | string
    fieldZhName?: NullableStringFieldUpdateOperationsInput | string | null
    fieldGroup?: NullableStringFieldUpdateOperationsInput | string | null
    ruleCategory?: NullableStringFieldUpdateOperationsInput | string | null
    ruleType?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardMeaning?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    sourceName?: StringFieldUpdateOperationsInput | string
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    severity?: NullableStringFieldUpdateOperationsInput | string | null
    severityBasis?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedAction?: NullableStringFieldUpdateOperationsInput | string | null
    requiresReview?: BoolFieldUpdateOperationsInput | boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferenceRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleId?: StringFieldUpdateOperationsInput | string
    domain?: StringFieldUpdateOperationsInput | string
    canonicalField?: StringFieldUpdateOperationsInput | string
    fieldZhName?: NullableStringFieldUpdateOperationsInput | string | null
    fieldGroup?: NullableStringFieldUpdateOperationsInput | string | null
    ruleCategory?: NullableStringFieldUpdateOperationsInput | string | null
    ruleType?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardValue?: NullableStringFieldUpdateOperationsInput | string | null
    standardMeaning?: NullableStringFieldUpdateOperationsInput | string | null
    code?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    sourceName?: StringFieldUpdateOperationsInput | string
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    severity?: NullableStringFieldUpdateOperationsInput | string | null
    severityBasis?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedAction?: NullableStringFieldUpdateOperationsInput | string | null
    requiresReview?: BoolFieldUpdateOperationsInput | boolean
    aliases?: NullableJsonNullValueInput | InputJsonValue
    evidence?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TravelTaskCreateInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogCreateNestedManyWithoutTaskInput
    qualityAuditEvents?: QualityAuditEventCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUncheckedCreateInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogUncheckedCreateNestedManyWithoutTaskInput
    qualityAuditEvents?: QualityAuditEventUncheckedCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUpdateManyWithoutTaskNestedInput
    qualityAuditEvents?: QualityAuditEventUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUncheckedUpdateManyWithoutTaskNestedInput
    qualityAuditEvents?: QualityAuditEventUncheckedUpdateManyWithoutTaskNestedInput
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

  export type QualityAuditEventCreateInput = {
    id?: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    task: TravelTaskCreateNestedOneWithoutQualityAuditEventsInput
  }

  export type QualityAuditEventUncheckedCreateInput = {
    id?: string
    taskId: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type QualityAuditEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    task?: TravelTaskUpdateOneRequiredWithoutQualityAuditEventsNestedInput
  }

  export type QualityAuditEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QualityAuditEventCreateManyInput = {
    id?: string
    taskId: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type QualityAuditEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QualityAuditEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    taskId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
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

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type FieldGovernanceRuleCountOrderByAggregateInput = {
    id?: SortOrder
    enName?: SortOrder
    zhName?: SortOrder
    significance?: SortOrder
    errorRange?: SortOrder
    exceptionRange?: SortOrder
    normalRange?: SortOrder
    suggestion?: SortOrder
    errorExpression?: SortOrder
    exceptionExpression?: SortOrder
    normalExpression?: SortOrder
    suggestionValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FieldGovernanceRuleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FieldGovernanceRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    enName?: SortOrder
    zhName?: SortOrder
    significance?: SortOrder
    errorRange?: SortOrder
    exceptionRange?: SortOrder
    normalRange?: SortOrder
    suggestion?: SortOrder
    errorExpression?: SortOrder
    exceptionExpression?: SortOrder
    normalExpression?: SortOrder
    suggestionValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FieldGovernanceRuleMinOrderByAggregateInput = {
    id?: SortOrder
    enName?: SortOrder
    zhName?: SortOrder
    significance?: SortOrder
    errorRange?: SortOrder
    exceptionRange?: SortOrder
    normalRange?: SortOrder
    suggestion?: SortOrder
    errorExpression?: SortOrder
    exceptionExpression?: SortOrder
    normalExpression?: SortOrder
    suggestionValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FieldGovernanceRuleSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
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

  export type ReferenceRuleCountOrderByAggregateInput = {
    id?: SortOrder
    ruleId?: SortOrder
    domain?: SortOrder
    canonicalField?: SortOrder
    fieldZhName?: SortOrder
    fieldGroup?: SortOrder
    ruleCategory?: SortOrder
    ruleType?: SortOrder
    originalValue?: SortOrder
    standardValue?: SortOrder
    standardMeaning?: SortOrder
    code?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    sourceName?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    severity?: SortOrder
    severityBasis?: SortOrder
    suggestedAction?: SortOrder
    requiresReview?: SortOrder
    aliases?: SortOrder
    evidence?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferenceRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    ruleId?: SortOrder
    domain?: SortOrder
    canonicalField?: SortOrder
    fieldZhName?: SortOrder
    fieldGroup?: SortOrder
    ruleCategory?: SortOrder
    ruleType?: SortOrder
    originalValue?: SortOrder
    standardValue?: SortOrder
    standardMeaning?: SortOrder
    code?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    sourceName?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    severity?: SortOrder
    severityBasis?: SortOrder
    suggestedAction?: SortOrder
    requiresReview?: SortOrder
    evidence?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferenceRuleMinOrderByAggregateInput = {
    id?: SortOrder
    ruleId?: SortOrder
    domain?: SortOrder
    canonicalField?: SortOrder
    fieldZhName?: SortOrder
    fieldGroup?: SortOrder
    ruleCategory?: SortOrder
    ruleType?: SortOrder
    originalValue?: SortOrder
    standardValue?: SortOrder
    standardMeaning?: SortOrder
    code?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    sourceName?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    severity?: SortOrder
    severityBasis?: SortOrder
    suggestedAction?: SortOrder
    requiresReview?: SortOrder
    evidence?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type TravelTaskLogListRelationFilter = {
    every?: TravelTaskLogWhereInput
    some?: TravelTaskLogWhereInput
    none?: TravelTaskLogWhereInput
  }

  export type QualityAuditEventListRelationFilter = {
    every?: QualityAuditEventWhereInput
    some?: QualityAuditEventWhereInput
    none?: QualityAuditEventWhereInput
  }

  export type TravelTaskLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type QualityAuditEventOrderByRelationAggregateInput = {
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

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type QualityAuditEventCountOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    eventType?: SortOrder
    uploadBatchId?: SortOrder
    sourceFileName?: SortOrder
    sourceSheet?: SortOrder
    sourceRowNumber?: SortOrder
    sourceRecordId?: SortOrder
    originalField?: SortOrder
    standardField?: SortOrder
    originalValue?: SortOrder
    suggestedValue?: SortOrder
    finalValue?: SortOrder
    originalCode?: SortOrder
    standardCode?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    valueSet?: SortOrder
    mappingRuleId?: SortOrder
    mappingRuleVersion?: SortOrder
    evidenceReferenceIds?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    operationSource?: SortOrder
    operationType?: SortOrder
    reviewStatus?: SortOrder
    reviewDecision?: SortOrder
    reviewerId?: SortOrder
    reviewedAt?: SortOrder
    reviewComment?: SortOrder
    parentEventId?: SortOrder
    payload?: SortOrder
    createdAt?: SortOrder
  }

  export type QualityAuditEventAvgOrderByAggregateInput = {
    sourceRowNumber?: SortOrder
  }

  export type QualityAuditEventMaxOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    eventType?: SortOrder
    uploadBatchId?: SortOrder
    sourceFileName?: SortOrder
    sourceSheet?: SortOrder
    sourceRowNumber?: SortOrder
    sourceRecordId?: SortOrder
    originalField?: SortOrder
    standardField?: SortOrder
    originalValue?: SortOrder
    suggestedValue?: SortOrder
    finalValue?: SortOrder
    originalCode?: SortOrder
    standardCode?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    valueSet?: SortOrder
    mappingRuleId?: SortOrder
    mappingRuleVersion?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    operationSource?: SortOrder
    operationType?: SortOrder
    reviewStatus?: SortOrder
    reviewDecision?: SortOrder
    reviewerId?: SortOrder
    reviewedAt?: SortOrder
    reviewComment?: SortOrder
    parentEventId?: SortOrder
    createdAt?: SortOrder
  }

  export type QualityAuditEventMinOrderByAggregateInput = {
    id?: SortOrder
    taskId?: SortOrder
    eventType?: SortOrder
    uploadBatchId?: SortOrder
    sourceFileName?: SortOrder
    sourceSheet?: SortOrder
    sourceRowNumber?: SortOrder
    sourceRecordId?: SortOrder
    originalField?: SortOrder
    standardField?: SortOrder
    originalValue?: SortOrder
    suggestedValue?: SortOrder
    finalValue?: SortOrder
    originalCode?: SortOrder
    standardCode?: SortOrder
    codeSystem?: SortOrder
    codeVersion?: SortOrder
    valueSet?: SortOrder
    mappingRuleId?: SortOrder
    mappingRuleVersion?: SortOrder
    sourceDocument?: SortOrder
    sourceSection?: SortOrder
    operationSource?: SortOrder
    operationType?: SortOrder
    reviewStatus?: SortOrder
    reviewDecision?: SortOrder
    reviewerId?: SortOrder
    reviewedAt?: SortOrder
    reviewComment?: SortOrder
    parentEventId?: SortOrder
    createdAt?: SortOrder
  }

  export type QualityAuditEventSumOrderByAggregateInput = {
    sourceRowNumber?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type TravelTaskLogCreateNestedManyWithoutTaskInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
  }

  export type QualityAuditEventCreateNestedManyWithoutTaskInput = {
    create?: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput> | QualityAuditEventCreateWithoutTaskInput[] | QualityAuditEventUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: QualityAuditEventCreateOrConnectWithoutTaskInput | QualityAuditEventCreateOrConnectWithoutTaskInput[]
    createMany?: QualityAuditEventCreateManyTaskInputEnvelope
    connect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
  }

  export type TravelTaskLogUncheckedCreateNestedManyWithoutTaskInput = {
    create?: XOR<TravelTaskLogCreateWithoutTaskInput, TravelTaskLogUncheckedCreateWithoutTaskInput> | TravelTaskLogCreateWithoutTaskInput[] | TravelTaskLogUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: TravelTaskLogCreateOrConnectWithoutTaskInput | TravelTaskLogCreateOrConnectWithoutTaskInput[]
    createMany?: TravelTaskLogCreateManyTaskInputEnvelope
    connect?: TravelTaskLogWhereUniqueInput | TravelTaskLogWhereUniqueInput[]
  }

  export type QualityAuditEventUncheckedCreateNestedManyWithoutTaskInput = {
    create?: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput> | QualityAuditEventCreateWithoutTaskInput[] | QualityAuditEventUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: QualityAuditEventCreateOrConnectWithoutTaskInput | QualityAuditEventCreateOrConnectWithoutTaskInput[]
    createMany?: QualityAuditEventCreateManyTaskInputEnvelope
    connect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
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

  export type QualityAuditEventUpdateManyWithoutTaskNestedInput = {
    create?: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput> | QualityAuditEventCreateWithoutTaskInput[] | QualityAuditEventUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: QualityAuditEventCreateOrConnectWithoutTaskInput | QualityAuditEventCreateOrConnectWithoutTaskInput[]
    upsert?: QualityAuditEventUpsertWithWhereUniqueWithoutTaskInput | QualityAuditEventUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: QualityAuditEventCreateManyTaskInputEnvelope
    set?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    disconnect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    delete?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    connect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    update?: QualityAuditEventUpdateWithWhereUniqueWithoutTaskInput | QualityAuditEventUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: QualityAuditEventUpdateManyWithWhereWithoutTaskInput | QualityAuditEventUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: QualityAuditEventScalarWhereInput | QualityAuditEventScalarWhereInput[]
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

  export type QualityAuditEventUncheckedUpdateManyWithoutTaskNestedInput = {
    create?: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput> | QualityAuditEventCreateWithoutTaskInput[] | QualityAuditEventUncheckedCreateWithoutTaskInput[]
    connectOrCreate?: QualityAuditEventCreateOrConnectWithoutTaskInput | QualityAuditEventCreateOrConnectWithoutTaskInput[]
    upsert?: QualityAuditEventUpsertWithWhereUniqueWithoutTaskInput | QualityAuditEventUpsertWithWhereUniqueWithoutTaskInput[]
    createMany?: QualityAuditEventCreateManyTaskInputEnvelope
    set?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    disconnect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    delete?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    connect?: QualityAuditEventWhereUniqueInput | QualityAuditEventWhereUniqueInput[]
    update?: QualityAuditEventUpdateWithWhereUniqueWithoutTaskInput | QualityAuditEventUpdateWithWhereUniqueWithoutTaskInput[]
    updateMany?: QualityAuditEventUpdateManyWithWhereWithoutTaskInput | QualityAuditEventUpdateManyWithWhereWithoutTaskInput[]
    deleteMany?: QualityAuditEventScalarWhereInput | QualityAuditEventScalarWhereInput[]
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

  export type TravelTaskUpdateOneRequiredWithoutLogsNestedInput = {
    create?: XOR<TravelTaskCreateWithoutLogsInput, TravelTaskUncheckedCreateWithoutLogsInput>
    connectOrCreate?: TravelTaskCreateOrConnectWithoutLogsInput
    upsert?: TravelTaskUpsertWithoutLogsInput
    connect?: TravelTaskWhereUniqueInput
    update?: XOR<XOR<TravelTaskUpdateToOneWithWhereWithoutLogsInput, TravelTaskUpdateWithoutLogsInput>, TravelTaskUncheckedUpdateWithoutLogsInput>
  }

  export type TravelTaskCreateNestedOneWithoutQualityAuditEventsInput = {
    create?: XOR<TravelTaskCreateWithoutQualityAuditEventsInput, TravelTaskUncheckedCreateWithoutQualityAuditEventsInput>
    connectOrCreate?: TravelTaskCreateOrConnectWithoutQualityAuditEventsInput
    connect?: TravelTaskWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TravelTaskUpdateOneRequiredWithoutQualityAuditEventsNestedInput = {
    create?: XOR<TravelTaskCreateWithoutQualityAuditEventsInput, TravelTaskUncheckedCreateWithoutQualityAuditEventsInput>
    connectOrCreate?: TravelTaskCreateOrConnectWithoutQualityAuditEventsInput
    upsert?: TravelTaskUpsertWithoutQualityAuditEventsInput
    connect?: TravelTaskWhereUniqueInput
    update?: XOR<XOR<TravelTaskUpdateToOneWithWhereWithoutQualityAuditEventsInput, TravelTaskUpdateWithoutQualityAuditEventsInput>, TravelTaskUncheckedUpdateWithoutQualityAuditEventsInput>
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

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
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

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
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

  export type QualityAuditEventCreateWithoutTaskInput = {
    id?: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type QualityAuditEventUncheckedCreateWithoutTaskInput = {
    id?: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type QualityAuditEventCreateOrConnectWithoutTaskInput = {
    where: QualityAuditEventWhereUniqueInput
    create: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput>
  }

  export type QualityAuditEventCreateManyTaskInputEnvelope = {
    data: QualityAuditEventCreateManyTaskInput | QualityAuditEventCreateManyTaskInput[]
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

  export type QualityAuditEventUpsertWithWhereUniqueWithoutTaskInput = {
    where: QualityAuditEventWhereUniqueInput
    update: XOR<QualityAuditEventUpdateWithoutTaskInput, QualityAuditEventUncheckedUpdateWithoutTaskInput>
    create: XOR<QualityAuditEventCreateWithoutTaskInput, QualityAuditEventUncheckedCreateWithoutTaskInput>
  }

  export type QualityAuditEventUpdateWithWhereUniqueWithoutTaskInput = {
    where: QualityAuditEventWhereUniqueInput
    data: XOR<QualityAuditEventUpdateWithoutTaskInput, QualityAuditEventUncheckedUpdateWithoutTaskInput>
  }

  export type QualityAuditEventUpdateManyWithWhereWithoutTaskInput = {
    where: QualityAuditEventScalarWhereInput
    data: XOR<QualityAuditEventUpdateManyMutationInput, QualityAuditEventUncheckedUpdateManyWithoutTaskInput>
  }

  export type QualityAuditEventScalarWhereInput = {
    AND?: QualityAuditEventScalarWhereInput | QualityAuditEventScalarWhereInput[]
    OR?: QualityAuditEventScalarWhereInput[]
    NOT?: QualityAuditEventScalarWhereInput | QualityAuditEventScalarWhereInput[]
    id?: UuidFilter<"QualityAuditEvent"> | string
    taskId?: UuidFilter<"QualityAuditEvent"> | string
    eventType?: StringFilter<"QualityAuditEvent"> | string
    uploadBatchId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceFileName?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSheet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceRowNumber?: IntNullableFilter<"QualityAuditEvent"> | number | null
    sourceRecordId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardField?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    suggestedValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    finalValue?: StringNullableFilter<"QualityAuditEvent"> | string | null
    originalCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    standardCode?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeSystem?: StringNullableFilter<"QualityAuditEvent"> | string | null
    codeVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    valueSet?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    mappingRuleVersion?: StringNullableFilter<"QualityAuditEvent"> | string | null
    evidenceReferenceIds?: JsonNullableFilter<"QualityAuditEvent">
    sourceDocument?: StringNullableFilter<"QualityAuditEvent"> | string | null
    sourceSection?: StringNullableFilter<"QualityAuditEvent"> | string | null
    operationSource?: StringFilter<"QualityAuditEvent"> | string
    operationType?: StringFilter<"QualityAuditEvent"> | string
    reviewStatus?: StringFilter<"QualityAuditEvent"> | string
    reviewDecision?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewerId?: StringNullableFilter<"QualityAuditEvent"> | string | null
    reviewedAt?: DateTimeNullableFilter<"QualityAuditEvent"> | Date | string | null
    reviewComment?: StringNullableFilter<"QualityAuditEvent"> | string | null
    parentEventId?: UuidNullableFilter<"QualityAuditEvent"> | string | null
    payload?: JsonNullableFilter<"QualityAuditEvent">
    createdAt?: DateTimeFilter<"QualityAuditEvent"> | Date | string
  }

  export type TravelTaskCreateWithoutLogsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    qualityAuditEvents?: QualityAuditEventCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUncheckedCreateWithoutLogsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    qualityAuditEvents?: QualityAuditEventUncheckedCreateNestedManyWithoutTaskInput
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
    qualityAuditEvents?: QualityAuditEventUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskUncheckedUpdateWithoutLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    qualityAuditEvents?: QualityAuditEventUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskCreateWithoutQualityAuditEventsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskUncheckedCreateWithoutQualityAuditEventsInput = {
    id?: string
    userInput: string
    status?: string
    destination?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    logs?: TravelTaskLogUncheckedCreateNestedManyWithoutTaskInput
  }

  export type TravelTaskCreateOrConnectWithoutQualityAuditEventsInput = {
    where: TravelTaskWhereUniqueInput
    create: XOR<TravelTaskCreateWithoutQualityAuditEventsInput, TravelTaskUncheckedCreateWithoutQualityAuditEventsInput>
  }

  export type TravelTaskUpsertWithoutQualityAuditEventsInput = {
    update: XOR<TravelTaskUpdateWithoutQualityAuditEventsInput, TravelTaskUncheckedUpdateWithoutQualityAuditEventsInput>
    create: XOR<TravelTaskCreateWithoutQualityAuditEventsInput, TravelTaskUncheckedCreateWithoutQualityAuditEventsInput>
    where?: TravelTaskWhereInput
  }

  export type TravelTaskUpdateToOneWithWhereWithoutQualityAuditEventsInput = {
    where?: TravelTaskWhereInput
    data: XOR<TravelTaskUpdateWithoutQualityAuditEventsInput, TravelTaskUncheckedUpdateWithoutQualityAuditEventsInput>
  }

  export type TravelTaskUpdateWithoutQualityAuditEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskUncheckedUpdateWithoutQualityAuditEventsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userInput?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    destination?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    logs?: TravelTaskLogUncheckedUpdateManyWithoutTaskNestedInput
  }

  export type TravelTaskLogCreateManyTaskInput = {
    id?: bigint | number
    step?: number
    logType?: string
    message?: string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type QualityAuditEventCreateManyTaskInput = {
    id?: string
    eventType: string
    uploadBatchId?: string | null
    sourceFileName?: string | null
    sourceSheet?: string | null
    sourceRowNumber?: number | null
    sourceRecordId?: string | null
    originalField?: string | null
    standardField?: string | null
    originalValue?: string | null
    suggestedValue?: string | null
    finalValue?: string | null
    originalCode?: string | null
    standardCode?: string | null
    codeSystem?: string | null
    codeVersion?: string | null
    valueSet?: string | null
    mappingRuleId?: string | null
    mappingRuleVersion?: string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: string | null
    sourceSection?: string | null
    operationSource?: string
    operationType: string
    reviewStatus?: string
    reviewDecision?: string | null
    reviewerId?: string | null
    reviewedAt?: Date | string | null
    reviewComment?: string | null
    parentEventId?: string | null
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

  export type QualityAuditEventUpdateWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QualityAuditEventUncheckedUpdateWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
    payload?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QualityAuditEventUncheckedUpdateManyWithoutTaskInput = {
    id?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    uploadBatchId?: NullableStringFieldUpdateOperationsInput | string | null
    sourceFileName?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSheet?: NullableStringFieldUpdateOperationsInput | string | null
    sourceRowNumber?: NullableIntFieldUpdateOperationsInput | number | null
    sourceRecordId?: NullableStringFieldUpdateOperationsInput | string | null
    originalField?: NullableStringFieldUpdateOperationsInput | string | null
    standardField?: NullableStringFieldUpdateOperationsInput | string | null
    originalValue?: NullableStringFieldUpdateOperationsInput | string | null
    suggestedValue?: NullableStringFieldUpdateOperationsInput | string | null
    finalValue?: NullableStringFieldUpdateOperationsInput | string | null
    originalCode?: NullableStringFieldUpdateOperationsInput | string | null
    standardCode?: NullableStringFieldUpdateOperationsInput | string | null
    codeSystem?: NullableStringFieldUpdateOperationsInput | string | null
    codeVersion?: NullableStringFieldUpdateOperationsInput | string | null
    valueSet?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleId?: NullableStringFieldUpdateOperationsInput | string | null
    mappingRuleVersion?: NullableStringFieldUpdateOperationsInput | string | null
    evidenceReferenceIds?: NullableJsonNullValueInput | InputJsonValue
    sourceDocument?: NullableStringFieldUpdateOperationsInput | string | null
    sourceSection?: NullableStringFieldUpdateOperationsInput | string | null
    operationSource?: StringFieldUpdateOperationsInput | string
    operationType?: StringFieldUpdateOperationsInput | string
    reviewStatus?: StringFieldUpdateOperationsInput | string
    reviewDecision?: NullableStringFieldUpdateOperationsInput | string | null
    reviewerId?: NullableStringFieldUpdateOperationsInput | string | null
    reviewedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reviewComment?: NullableStringFieldUpdateOperationsInput | string | null
    parentEventId?: NullableStringFieldUpdateOperationsInput | string | null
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