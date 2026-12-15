/**
 * Internal shared state class used to audit the application.
 * @private
 */
declare const _default: {
    /**
     * Number of connected clients by role.
     *
     * @example
     * {
     *   player: 12,
     *   controller: 1,
     * }
     */
    numClients: {
        type: string;
        default: {};
    };
    /**
     * Average latency in seconds computed from ping/pong information.
     */
    averageNetworkLatency: {
        type: string;
        default: number;
    };
    /**
     * Time window in second used to compute the average latency. Defaults to 5
     */
    averageNetworkLatencyWindow: {
        type: string;
        default: number;
    };
    /**
     * Period in second at which the average latency is computed. Defaults to 2
     */
    averageNetworkLatencyPeriod: {
        type: string;
        default: number;
    };
};
export default _default;
//# sourceMappingURL=audit-state-class-description.d.ts.map