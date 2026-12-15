import SharedState from './SharedState.js';
import SharedStateCollection from './SharedStateCollection.js';
export declare const kStateManagerInit: unique symbol;
export declare const kStateManagerDeleteState: unique symbol;
export declare const kPendingSharedStateConstructionData: unique symbol;
export declare const kStateManagerClient: unique symbol;
export type stateManagerObserveCallback = () => any;
export type stateManagerDeleteObserveCallback = () => any;
/**
 * Callback executed when a state is created on the network.
 *
 * @callback stateManagerObserveCallback
 * @async
 * @param {string} className - name of the class
 * @param {number} stateId - id of the state
 * @param {number} nodeId - id of the node that created the state
 */
/**
 * Callback to execute in order to remove a {@link stateManagerObserveCallback}
 * from the list of observer.
 *
 * @callback stateManagerDeleteObserveCallback
 */
/** @private */
declare class BaseStateManager {
    #private;
    constructor();
    /** @private */
    private [kStateManagerDeleteState];
    /**
     * Executed on `client.init`
     * @param {Number} id - Id of the node.
     * @param {Object} transport - Transport to use for synchronizing the states.
     *  Must implement a basic EventEmitter API.
     *
     * @private
     */
    private [kStateManagerInit];
    /**
     * Validates the given class description.
     *
     * @throws Throws if the class description is invalid
     * @param {*} classDescription
     * @returns undefined
     */
    validateClassDescription(classDescription: any): void;
    /**
     * Return a class description from a given class name
     *
     * @param {SharedStateClassName} className - Name of the shared state class.
     *  (cf. ServerStateManager)
     * @return {SharedStateClassDescription}
     * @example
     * const classDescription = await client.stateManager.getClassDescription('my-class');
     */
    getClassDescription(className: SharedStateClassName): SharedStateClassDescription;
    /**
     * Create a {@link SharedState} instance from a registered class.
     *
     * @param {SharedStateClassName} className - Name of the class.
     * @param {Object.<string, any>} [initValues={}] - Default values of the created shared state.
     * @returns {Promise<SharedState>}
     * @example
     * const state = await client.stateManager.create('my-class');
     */
    create(className: SharedStateClassName, initValues?: Record<string, any>): Promise<SharedState>;
    attach(className: SharedStateClassName): Promise<SharedState>;
    attach(className: SharedStateClassName, stateId: number): Promise<SharedState>;
    attach(className: SharedStateClassName, options?: {
        whiteList?: string[];
        blackList?: string[];
    }): Promise<SharedState>;
    attach(className: SharedStateClassName, stateId: number, options?: {
        whiteList?: string[];
        blackList?: string[];
    }): Promise<SharedState>;
    observe(callback: stateManagerObserveCallback): any;
    observe(className: SharedStateClassName, callback: stateManagerObserveCallback): any;
    observe(callback: stateManagerObserveCallback, options: {
        excludeLocal?: boolean;
    }): any;
    observe(className: SharedStateClassName, callback: stateManagerObserveCallback, options: {
        excludeLocal?: boolean;
    }): any;
    /** @private */
    private #filterObserve;
    getCollection(className: SharedStateClassName): Promise<SharedStateCollection>;
    getCollection(className: SharedStateClassName, options?: {
        excludeLocal?: boolean;
        whiteList?: string[];
        blackList?: string[];
    }): Promise<SharedStateCollection>;
    /**
     * @deprecated Use {@link BaseStateManager#getClassDescription} instead.
     */
    getSchema(className: any): Promise<Record<string, SharedStateParameterDescription>>;
}
export default BaseStateManager;
//# sourceMappingURL=BaseStateManager.d.ts.map