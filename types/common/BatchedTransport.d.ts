/**
 * This class proxies transports, i.e. WebSockets, to batch message sends
 * @private
 */
declare class BatchedTransport {
    #private;
    constructor(transport: any);
    addListener(channel: any, callback: any): void;
    emit(channel: any, ...args: any[]): Promise<void>;
    removeListener(channel: any, callback: any): void;
    removeAllListeners(channel?: null): void;
}
export default BatchedTransport;
//# sourceMappingURL=BatchedTransport.d.ts.map