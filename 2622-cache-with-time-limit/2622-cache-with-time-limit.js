var TimeLimitedCache = function() {
    this.cache = new Map();
};

/**
 * @param {number} key
 * @param {number} value
 * @param {number} duration
 * @return {boolean}
 */
TimeLimitedCache.prototype.set = function(key, value, duration) {
    const now = Date.now();
    const existing = this.cache.get(key);

    const isExisting = existing && existing.expiry > now;

    this.cache.set(key, {
        value: value,
        expiry: now + duration
    });

    return !!isExisting;
};

/**
 * @param {number} key
 * @return {number}
 */
TimeLimitedCache.prototype.get = function(key) {
    const entry = this.cache.get(key);

    if (!entry || entry.expiry <= Date.now()) {
        return -1;
    }

    return entry.value;
};

/**
 * @return {number}
 */
TimeLimitedCache.prototype.count = function() {
    const now = Date.now();
    let total = 0;

    for (const [key, entry] of this.cache) {
        if (entry.expiry > now) {
            total++;
        } else {
            this.cache.delete(key);
        }
    }

    return total;
};