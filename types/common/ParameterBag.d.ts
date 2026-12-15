export declare const sharedOptions: {
    nullable: boolean;
    event: boolean;
    required: boolean;
    metas: {};
    filterChange: boolean;
    immediate: boolean;
    acknowledge: boolean;
};
export declare const types: {
    boolean: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        };
        coerceFunction: (name: any, def: any, value: any) => value is true;
    };
    string: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        };
        coerceFunction: (name: any, def: any, value: any) => string;
    };
    integer: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        } & {
            min: number;
            max: number;
        };
        sanitizeDescription: (def: any) => any;
        coerceFunction: (name: any, def: any, value: any) => number;
    };
    float: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        } & {
            min: number;
            max: number;
        };
        sanitizeDescription: (def: any) => any;
        coerceFunction: (name: any, def: any, value: any) => number;
    };
    enum: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        };
        coerceFunction: (name: any, def: any, value: any) => any;
    };
    any: {
        required: string[];
        readonly defaultOptions: {
            nullable: boolean;
            event: boolean;
            required: boolean;
            metas: {};
            filterChange: boolean;
            immediate: boolean;
            acknowledge: boolean;
        };
        coerceFunction: (name: any, def: any, value: any) => any;
    };
};
/** @private */
declare class ParameterBag {
    #private;
    static validateDescription(description: any): void;
    static getFullDescription(description: any): any;
    constructor(description: any, initValues?: {});
    /**
     * Define if the parameter exists.
     *
     * @param {string} name - Name of the parameter.
     * @return {Boolean}
     */
    has(name: string): boolean;
    /**
     * Return values of all parameters as a flat object. If a parameter is of `any`
     * type, a deep copy is made.
     *
     * @return {object}
     */
    getValues(): object;
    /**
     * Return values of all parameters as a flat object. Similar to `getValues` but
     * returns a reference to the underlying value in case of `any` type. May be
     * useful if the underlying value is big (e.g. sensors recordings, etc.) and
     * deep cloning expensive. Be aware that if changes are made on the returned
     * object, the state of your application will become inconsistent.
     *
     * @return {object}
     */
    getValuesUnsafe(): object;
    /**
     * Return the value of the given parameter. If the parameter is of `any` type,
     * a deep copy is returned.
     *
     * @param {string} name - Name of the parameter.
     * @return {Mixed} - Value of the parameter.
     */
    get(name: string): Mixed;
    /**
     * Similar to `get` but returns a reference to the underlying value in case of
     * `any` type. May be useful if the underlying value is big (e.g. sensors
     * recordings, etc.) and deep cloning expensive. Be aware that if changes are
     * made on the returned object, the state of your application will become
     * inconsistent.
     *
     * @param {string} name - Name of the parameter.
     * @return {Mixed} - Value of the parameter.
     */
    getUnsafe(name: string): Mixed;
    /**
     * Check that the value is valid according to the class definition and return it coerced.
     *
     * @param {String} name - Name of the parameter.
     * @param {Mixed} value - Value of the parameter.
     */
    coerceValue(name: string, value: Mixed): Mixed;
    /**
     * Set the value of a parameter. If the value of the parameter is updated
     * (aka if previous value is different from new value) all registered
     * callbacks are registered.
     *
     * @param {string} name - Name of the parameter.
     * @param {Mixed} value - Value of the parameter.
     * @return {Array} - [new value, updated flag].
     */
    set(name: string, value: Mixed): any[];
    /**
     * Reset a parameter to its initialization values. Reset all parameters if no argument.
     * @note - prefer `state.set(state.getInitValues())`
     *         or     `state.set(state.getDefaultValues())`
     *
     * @param {string} [name=null] - Name of the parameter to reset.
     */
    /**
     * @return {object}
     */
    getDescription(name?: null): object;
    getInitValues(): {};
    getDefaults(): {};
    getParamListByDescriptor(descriptorName: any, descriptorValue: any): string[];
}
export default ParameterBag;
//# sourceMappingURL=ParameterBag.d.ts.map