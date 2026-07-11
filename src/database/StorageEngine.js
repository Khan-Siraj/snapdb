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


}