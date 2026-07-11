class StorageEngine {
    #store = new Map()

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

        if (typeof key != "string" || key.trim() == "") {
            throw new Error("Key must be a non-empty string.")
        }

        this.#store.set(key, value)
    }
}