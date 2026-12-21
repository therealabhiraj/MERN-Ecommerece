const productFeature = require("../models/productFeature");

async function applySearch(queryString) {
    if (!queryString.search || typeof queryString.search !== "string") {
        return {};
    }

    const sanitizedKeyword = queryString.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regExp = new RegExp(sanitizedKeyword, "i");

    const matchingFeature = await productFeature.find({
        $or: [
            { brand: regExp },
            { categories: regExp },
            { description: regExp }
        ]
    }).select("_id");

    const featureIds = matchingFeature.map(f => f._id);

    return {
        $or: [
            { name: regExp },
            { feature: { $in: featureIds } }
        ]
    };
}

async function applyFilter(queryString) {
    const queryObjCopy = { ...queryString };

    const excludedFields = ["search", "sort", "page", "limit"];
    excludedFields.forEach(field => delete queryObjCopy[field]);

    if (Object.keys(queryObjCopy).length === 0) return {};

    const featureFilter = {};
    const productFilter = {};

    for (const key in queryObjCopy) {
        let value = queryObjCopy[key];

        if (typeof value === "object" && value !== null) {
            const parseObj = {};
            for (const op in value) {
                if (["gte", "gt", "lte", "lt"].includes(op)) {
                    parseObj[`$${op}`] = Number(value[op]) || value[op];
                }
            }
            value = parseObj;
        }

        if (key === "name") {
            productFilter[key] = value;
        } else {
            featureFilter[key] = value;
        }
    }

    if (Object.keys(featureFilter).length > 0) {
        const matchingFeature = await productFeature.find(featureFilter).select("_id");
        const featureIds = matchingFeature.map(f => f._id);
        productFilter.feature = { $in: featureIds };
    }

    return productFilter;
}



function applySort(results, queryString){
    const sortBy = typeof queryString.sort === "string" ? queryString.sort : "-createdAt"
    const [field] = sortBy.split(",")
    const key = field.replace(/^-/, "")
    const direction = field.startsWith("-") ? -1 : 1

    if (Array.isArray(results)) {
        return results.sort((a, b) => {
            const aValue = new Date(a[key] ?? 0).getTime()
            const bValue = new Date(b[key] ?? 0).getTime()
            return (aValue - bValue) * direction
        })
    }

    return results.sort(sortBy.split(",").join(" "))
}

function applyPagination(mongooseQuery, queryString){
    const page = Math.max(1, Number(queryString.page) || 1)
    const limit = Math.max(1, Number(queryString.limit) || 10)
    const skip = (page - 1) * limit

    return mongooseQuery.skip(skip).limit(limit);
}

module.exports = { applyFilter, applyPagination, applySearch, applySort }
