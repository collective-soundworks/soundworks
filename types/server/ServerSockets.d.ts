export declare const kSocketsStart: unique symbol;
export declare const kSocketsStop: unique symbol;
export declare const kSocketsDeleteSocket: unique symbol;
export declare const kSocketsLatencyStatsWorker: unique symbol;
export declare const kSocketsDebugPreventHeartBeat: unique symbol;
/**
 * Manage all {@link ServerSocket} instances.
 *
 * _Important: In most cases, you should consider using a {@link SharedState}
 * rather than directly using the ServerSocket instance._
 */
declare class ServerSockets {
    #private;
    constructor(server: any, config: any);
    /**
     * Initialize sockets, all sockets are added to two rooms by default:
     * - to the room corresponding to the client `role`
     * - to the '*' room that holds all connected sockets
     * @private
     */
    private [kSocketsStart];
    /**
     * Terminate all existing sockets.
     * @private
     */
    private [kSocketsStop];
    /**
     * Delete given socket.
     * @private
     */
    private [kSocketsDeleteSocket];
    /** @private */
    private entries;
    /** @private */
    private keys;
    /** @private */
    private values;
    forEach(func: any): void;
}
export default ServerSockets;
//# sourceMappingURL=ServerSockets.d.ts.map