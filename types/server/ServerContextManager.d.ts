import Server from './Server.js';
import ServerContext from './ServerContext.js';
export declare const kServerContextManagerStart: unique symbol;
export declare const kServerContextManagerStop: unique symbol;
export declare const kServerContextManagerAddClient: unique symbol;
export declare const kServerContextManagerRemoveClient: unique symbol;
export declare const kServerContextManagerRegister: unique symbol;
export declare const kServerContextManagerContexts: unique symbol;
/**
 * Manage the different server-side contexts and their lifecycle.
 *
 * The `ServerContextManager` is automatically instantiated by the {@link Server}.
 *
 * _WARNING: Most of the time, you should not have to manipulate the context manager directly._
 *
 * @template T
 */
declare class ServerContextManager<T> {
    #private;
    /**
     * @param {Server} server - Instance of the soundworks server.
     * @hideconstructor
     */
    constructor(server: Server);
    /**
     * Register a context in the manager.
     * This method is called in the {@link ServerContext} constructor
     *
     * @param {ServerContext} context - Context instance to register.
     *
     * @private
     */
    private [kServerContextManagerRegister];
    /**
     * Start all contexts registered before `await server.start()`.
     * Called on {@link Server#start}
     *
     * @private
     */
    private [kServerContextManagerStart];
    /**
     * Stop all contexts. Called on {@link Server#stop}
     *
     * @private
     */
    private [kServerContextManagerStop];
    /**
     * Called when a client connects to the server (websocket handshake)
     *
     * @param {ServerClient} client
     *
     * @private
     */
    private [kServerContextManagerAddClient];
    /**
     * Called when a client connects to the server (websocket 'close' event)
     *
     * @param {ServerClient} client
     *
     * @private
     */
    private [kServerContextManagerRemoveClient];
    /**
     * Retrieve a started context from its name.
     *
     * _WARNING: Most of the time, you should not have to call this method manually._
     *
     * @param {string} contextName - Name of the context.
     * @return {Promise<T<ServerContext>>}
     */
    get(contextName: string): Promise<T<ServerContext>>;
}
export default ServerContextManager;
//# sourceMappingURL=ServerContextManager.d.ts.map