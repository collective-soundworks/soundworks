export declare const kSocketClientId: unique symbol;
export declare const kSocketTerminate: unique symbol;
/**
 * Simple publish / subscribe wrapper built on top of the
 * [ws](https://github.com/websockets/ws) library.
 *
 * An instance of {@link ServerSocket} is automatically created per client
 * when it connects (see {@link SeverClient#socket}).
 *
 * _Important: In most cases, you should consider using a {@link SharedState}
 * rather than directly using the Socket instance._
 *
 * @hideconstructor
 */
declare class ServerSocket {
    #private;
    constructor(ws: any, sockets: any);
    /**
     * Removes all listeners and immediately close the web socket.
     *
     * Is automatically called when socket is closed on the client side or when
     * Server is stopped
     *
     * @private
     */
    private [kSocketTerminate];
    /**
     * Reference to the @link{ServerSockets} instance.
     */
    get sockets(): null;
    /**
     * Ready state of the underlying socket instance.
     *
     * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState}
     * @type {number}
     */
    get readyState(): number;
    /**
     * Send messages with JSON compatible data types on a given channel.
     *
     * @param {string} channel - Channel name.
     * @param {...*} args - Payload of the message. As many arguments as needed, of
     *  JSON compatible data types (i.e. string, number, boolean, object, array and null).
     */
    send(channel: string, ...args: any[]): void;
    /**
     * Listen messages with JSON compatible data types on a given channel.
     *
     * @param {string} channel - Channel name.
     * @param {Function} callback - Callback to execute when a message is received.
     *  Arguments of the callback function will match the arguments sent using the
     *  {@link ServerSocket#send} method.
     */
    addListener(channel: string, callback: Function): void;
    /**
     * Remove a listener of messages with JSON compatible data types from a given channel.
     *
     * @param {string} channel - Channel name.
     * @param {Function} callback - Callback to remove.
     */
    removeListener(channel: string, callback: Function): void;
    /**
     * Remove all listeners of messages with JSON compatible data types.
     *
     * @param {string} channel - Channel name.
     */
    removeAllListeners(channel?: string): void;
}
export default ServerSocket;
//# sourceMappingURL=ServerSocket.d.ts.map