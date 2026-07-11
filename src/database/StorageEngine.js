class StorageEngine {
    #store = new Map()

    /** 
        * Validate key 
        *
        * @param {string} key - unique identifier for validation.
        * @throws {TypeError} if key is not a non-empty string
        * @return {boolean} if key is valid
    */
    #validateKey(key) {
        if (typeof key != "string" || key.trim() == "") {
            throw new Error("Key must be a non-empty string.")
        }

        return true
    }

    /**
         * Stores a value associated with the given key.
         *
         * @param {string} key - Unique identifier for the value.
         * @param {*} value - Any JavaScript value.
         *
         * @throws {TypeError} If the key is not a non-empty string.
         *
         * @returns {void}
    */
    set(key, value) {

        this.#validateKey(key)

        this.#store.set(key, value)
    }

    /** 
         * Get the value associated with the specified key
         * @param {string} key - unique identifier for lookup into map 
         * @throws {TypeError} If key is not a non-empty string.
         * @return {any} Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
         * Use has(key) to check the key exists. 
        */
    get(key) {
        this.#validateKey(key)
        return this.#store.get(key)
    }

    /** 
         * Check the specified key exists or not
         * @param {string} key - unique identifier for lookup into map 
         * @throws {TypeError} If key is not a non-empty string.
         * @return {boolean} Returns true if key exists false if not.
        */
    has(key) {
        this.#validateKey(key)
        return this.#store.has(key)
    }
}