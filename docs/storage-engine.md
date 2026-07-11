# Storage Engine

The StorageEngine is the core in-memory key-value store of SnapDB.

It is responsible only for storing and retrieving data.
It is NOT responsible for:

- Networking
- Persistence
- Replication
- Logging

---

## set(key, value)

### Description

Stores a value associated with a key.

### Parameters

| Name | Type | Required |
|------|------|----------|
| key | string | Yes |
| value | any | Yes |

### Returns

Nothing.

### Throws

TypeError

If key is

- empty
- whitespace
- not a string

### Example

```javascript
db.set("name", "Siraj");
db.set("age", 25);
db.set("user", { id: 1 });
```

---

## get(key)

### Description

Returns the value associated with the key.

### Returns

Returns exactly the stored value.

If the stored value is

```javascript
undefined
```

then

```javascript
db.get(key)
```

returns

```javascript
undefined
```

If the key does not exist,

`get()` also returns

```javascript
undefined
```

To determine whether a key exists,
use

```javascript
has(key)
```

### Example

```javascript
db.set("a", undefined);

db.get("a"); // undefined

db.has("a"); // true

db.get("b"); // undefined

db.has("b"); // false
```