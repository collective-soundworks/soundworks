export declare const kSharedStatePrivateAttachClient: unique symbol;
export declare const kSharedStatePrivateDetachClient: unique symbol;
export declare const kSharedStatePrivateGetValues: unique symbol;
/**
 * The "real" state, this instance is kept private by the server.StateManager.
 * It can only be accessed through a SharedState proxy.
 *
 * @private
 */
declare class SharedStatePrivate {
    #private;
    constructor(manager: any, className: any, classDefinition: any, id: any, initValues?: {});
    get id(): null;
    get className(): null;
    get ownerId(): null;
    get attachedClients(): Map<any, any>;
    get parameters(): null;
    [kSharedStatePrivateGetValues](): any;
    [kSharedStatePrivateAttachClient](instanceId: any, client: any, isOwner: any, options: any): void;
    [kSharedStatePrivateDetachClient](instanceId: any, client: any): void;
}
export default SharedStatePrivate;
//# sourceMappingURL=SharedStatePrivate.d.ts.map