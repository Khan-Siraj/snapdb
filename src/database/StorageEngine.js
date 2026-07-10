class StorageEngine {
    #store = new Map()

    set(key, value) {

        if (typeof key != "string" || key.trim() == "")
            throw new Error("Key must be a non-empty string.")

        this.#store.set(key, value)
    }
}