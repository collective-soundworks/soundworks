export type sharedStateCollectionOnUpdateCallback = (state: SharedState, newValues: Object | any, oldValues: Object | any, unsubscribe: sharedStateCollectionDeleteOnUpdateCallback) => any;
export type sharedStateCollectionDeleteOnUpdateCallback = () => any;
export type sharedStateCollectionOnAttachCallback = (state: SharedState) => any;
export type sharedStateCollectionDeleteOnAttachCallback = () => any;
export type sharedStateCollectionOnDetachCallback = (state: SharedState) => any;
export type sharedStateCollectionDeleteOnDetachCallback = () => any;
export type sharedStateCollectionOnChangeCallback = () => any;
export type sharedStateCollectionDeleteOnChangeCallback = () => any;
/**
 * Callback to execute when an update is triggered on one of the shared states
 * of the collection.
 *
 * @callback sharedStateCollectionOnUpdateCallback
 * @param {SharedState} state - The shared state instance that triggered the update.
 * @param {Object|any} newValues - Key / value pairs of the updates that have been
 *  applied to the state, or single value if the callback has been registered against
 *  a parameter name filter.
 * @param {Object|any} oldValues - Key / value pairs of the updated params before
 *  the updates has been applied to the state, or single value if the callback has been
 *  registered against a parameter name filter.
 * @param {sharedStateCollectionDeleteOnUpdateCallback} unsubscribe - Reference to unsubscribe
 *  function returned by the `SharedStateCollection#onUpdate` method.
 */
/**
 * Delete the registered {@link sharedStateCollectionOnUpdateCallback} when executed.
 *
 * @callback sharedStateCollectionDeleteOnUpdateCallback
 */
/**
 * Callback to execute when an new shared state is added to the collection
 *
 * @callback sharedStateCollectionOnAttachCallback
 * @param {SharedState} state - The newly shared state instance added to the collection.
 */
/**
 * Delete the registered {@link sharedStateCollectionOnAttachCallback} when executed.
 *
 * @callback sharedStateCollectionDeleteOnAttachCallback
 */
/**
 * Callback to execute when an shared state is removed from the collection, i.e.
 * has been deleted by its owner.
 *
 * @callback sharedStateCollectionOnDetachCallback
 * @param {SharedState} state - The shared state instance removed from the collection.
 */
/**
 * Delete the registered {@link sharedStateCollectionOnDetachCallback} when executed.
 *
 * @callback sharedStateCollectionDeleteOnDetachCallback
 */
/**
 * Callback to execute when any state of the collection is attached, removed, or updated.
 *
 * @callback sharedStateCollectionOnChangeCallback
 */
/**
 * Delete the registered {@link sharedStateCollectionOnChangeCallback}.
 *
 * @callback sharedStateCollectionDeleteOnChangeCallback
 */
export declare const kSharedStateCollectionInit: unique symbol;
/**
 * The `SharedStateCollection` interface represent a collection of all states
 * created from a given class name on the network.
 *
 * It can optionally exclude the states created by the current node.
 *
 * See {@link ClientStateManager#getCollection} and
 * {@link ServerStateManager#getCollection} for factory methods API
 *
 * ```
 * const collection = await client.stateManager.getCollection('my-class');
 * const allValues = collection.getValues();
 * collection.onUpdate((state, newValues, oldValues) => {
 *   // do something
 * });
 * ```
 * @hideconstructor
 */
declare class SharedStateCollection {
    #private;
    constructor(stateManager: any, className: any, options?: {});
    /** @private */
    private [kSharedStateCollectionInit];
    /**
     * Size of the collection, alias `size`
     * @type {number}
     * @readonly
     */
    readonly get length(): number;
    /**
     * Size of the collection, , alias `length`
     * @type {number}
     */
    get size(): number;
    /**
     * Name of the class from which the collection has been created.
     * @type {String}
     */
    get className(): string;
    /**
     * @deprecated Use {@link SharedStateCollection#className} instead.
     */
    get schemaName(): string;
    /**
     * @deprecated Use {@link SharedStateCollection#getDescription} instead.
     */
    getSchema(paramName?: null): Record<string, SharedStateParameterDescription> | SharedStateParameterDescription;
    /**
     * Return the underlying {@link SharedStateClassDescription} or the
     * {@link SharedStateParameterDescription} if `paramName` is given.
     *
     * @param {string} [paramName=null] - If defined, returns the parameter
     *  description of the given parameter name rather than the full class description.
     * @return {SharedStateClassDescription|SharedStateParameterDescription}
     * @throws Throws if `paramName` is not null and does not exists.
     * @example
     * const classDescription = collection.getDescription();
     * const paramDescription = collection.getDescription('my-param');
     */
    getDescription(paramName?: string): SharedStateClassDescription | SharedStateParameterDescription;
    /**
     * Get the default values as declared in the class description.
     *
     * @return {object}
     * @example
     * const defaults = state.getDefaults();
     */
    getDefaults(): object;
    /**
     * Return the current values of all the states in the collection.
     * @return {Object[]}
     */
    getValues(): Object[];
    /**
     * Return the current values of all the states in the collection.
     *
     * Similar to `getValues` but returns a reference to the underlying value in
     * case of `any` type. May be useful if the underlying value is big (e.g.
     * sensors recordings, etc.) and deep cloning expensive. Be aware that if
     * changes are made on the returned object, the state of your application will
     * become inconsistent.
     *
     * @return {Object[]}
     */
    getValuesUnsafe(): Object[];
    /**
     * Return the current param value of all the states in the collection.
     *
     * @param {String} name - Name of the parameter
     * @return {any[]}
     */
    get(name: string): any[];
    /**
     * Similar to `get` but returns a reference to the underlying value in case of
     * `any` type. May be useful if the underlying value is big (e.g. sensors
     * recordings, etc.) and deep cloning expensive. Be aware that if changes are
     * made on the returned object, the state of your application will become
     * inconsistent.
     *
     * @param {String} name - Name of the parameter
     * @return {any[]}
     */
    getUnsafe(name: string): any[];
    set(updates: object): Promise<Array<Object>>;
    set(name: SharedStateParameterName, value: any): Promise<Array<Object>>;
    /**
     * Subscribe to any updates in the collection.
     *
     * @overload
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    /**
     * Subscribe to updates in the collection filtered by a given parameter name.
     *
     * @overload
     * @param {SharedStateParameterName} paramName
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    /**
     * Register a function to execute when any shared state of the collection is updated.
     *
     * Alternative signatures:
     * - `collection.onUpdate(callback, executeListener)`
     * - `collection.onUpdate(paramName, callback, executeListener)`
     *
     * @param {SharedStateParameterName} paramName
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    onUpdate(callback: sharedStateCollectionOnUpdateCallback, executeListener?: boolean): sharedStateCollectionDeleteOnUpdateCallback;
    /**
     * Subscribe to any updates in the collection.
     *
     * @overload
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    /**
     * Subscribe to updates in the collection filtered by a given parameter name.
     *
     * @overload
     * @param {SharedStateParameterName} paramName
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    /**
     * Register a function to execute when any shared state of the collection is updated.
     *
     * Alternative signatures:
     * - `collection.onUpdate(callback, executeListener)`
     * - `collection.onUpdate(paramName, callback, executeListener)`
     *
     * @param {SharedStateParameterName} paramName
     * @param {sharedStateCollectionOnUpdateCallback}
     *  callback - Callback to execute when an update is applied on a state.
     * @param {Boolean} [executeListener=false] - Execute the callback immediately
     *  with current state values. Note that `oldValues` will be set to `{}`.
     * @returns {sharedStateCollectionDeleteOnUpdateCallback} - Function that delete
     *  the registered listener when executed.
     */
    onUpdate(paramName: SharedStateParameterName, callback: sharedStateCollectionOnUpdateCallback, executeListener?: boolean): sharedStateCollectionDeleteOnUpdateCallback;
    /**
     * Register a function to execute when a shared state is attached to the collection,
     * i.e. when a node creates a new state from same {@link SharedState} class.
     *
     * @param {sharedStateCollectionOnAttachCallback} callback - callback to execute
     *   when a state is added to the collection.
     * @param {boolean} executeListener - execute the callback with the states
     *   already present in the collection.
     * @returns {sharedStateCollectionDeleteOnAttachCallback} - Function that delete
     *   the registered listener when executed.
     */
    onAttach(callback: sharedStateCollectionOnAttachCallback, executeListener?: boolean): sharedStateCollectionDeleteOnAttachCallback;
    /**
     * Register a function to execute when a shared state is removed from the collection,
     * i.e. when it is deleted by its owner.
     *
     * @param {sharedStateCollectionOnDetachCallback} callback - callback to execute
     *   when a state is removed from the collection.
     * @returns {sharedStateCollectionDeleteOnDetachCallback} - Function that delete
     *   the registered listener when executed.
     */
    onDetach(callback: sharedStateCollectionOnDetachCallback): sharedStateCollectionDeleteOnDetachCallback;
    /**
     * Register a function to execute when any state of the collection is either attached,
     * removed, or updated.
     *
     * @param {sharedStateCollectionOnChangeCallback} callback - callback to execute
     *   when any state of the collection is either attached, updated, or detached.
     * @returns {sharedStateCollectionDeleteOnChangeCallback} - Function that delete
     *   the registered listener when executed.
     * @example
     * const collection = await client.stateManager.getCollection('player');
     * collection.onChange(() => renderApp(), true);
     */
    onChange(callback: sharedStateCollectionOnChangeCallback, executeListener?: boolean): sharedStateCollectionDeleteOnChangeCallback;
    /**
     * Detach from the collection, i.e. detach all underlying shared states.
     * @type {number}
     */
    detach(): Promise<void>;
    /**
     * Execute the given function once for each states of the collection (see `Array.forEach`).
     *
     * @param {Function} func - A function to execute for each element in the array.
     *  Its return value is discarded.
     */
    forEach(func: Function): void;
    /**
     * Creates a new array populated with the results of calling a provided function
     * on every state of the collection (see `Array.map`).
     *
     * @param {Function} func - A function to execute for each element in the array.
     *  Its return value is added as a single element in the new array.
     */
    map(func: Function): any[];
    /**
     * Creates a shallow copy of a portion of the collection, filtered down to just
     * the estates that pass the test implemented by the provided function (see `Array.filter`).
     *
     * @param {Function} func - A function to execute for each element in the array.
     *  It should return a truthy to keep the element in the resulting array, and a
     *  falsy value otherwise.
     */
    filter(func: Function): any[];
    /**
     * Sort the elements of the collection in place (see `Array.sort`).
     *
     * @param {Function} func - Function that defines the sort order.
     */
    sort(func: Function): void;
    /**
     * Returns the first element of the collection that satisfies the provided testing
     * function. If no values satisfy the testing function, undefined is returned.
     *
     * @param {Function} func - Function to execute for each element in the array.
     *  It should return a truthy value to indicate a matching element has been found.
     * @return {}
     */
    find(func: Function): any;
    /**
     * Execute a user-supplied "reducer" callback function on each element of the collection,
     * in order, passing in the return value from the calculation on the preceding element.
     * The final result of running the reducer across all elements of the array is a single value.
     *
     * @template T
     * @param {Function} func - A function to execute for each element in the array.
     *  Its return value becomes the value of the accumulator parameter on the next
     *  invocation of callbackFn. For the last invocation, the return value becomes
     *  the return value of reduce(). The function is called with the following arguments:
     * @param {T} initialValue - A value to which accumulator is initialized the first
     *  time the callback is called. If initialValue is specified, callbackFn starts
     *  executing with the first value in the array as currentValue.
     * @return {T}
     */
    reduce<T>(func: Function, initialValue: T): T;
    /**
     * Iterable API, e.g. for use in `for .. of` loops
     */
    [Symbol.iterator](): {
        next: () => {
            value: any;
            done: boolean;
        };
    };
}
export default SharedStateCollection;
//# sourceMappingURL=SharedStateCollection.d.ts.map