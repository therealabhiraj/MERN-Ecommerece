const productFeatures = require("../models/productFeature")
const users = require("../models/user")

function getReferenceId(reference) {
    if (reference && typeof reference === "object") {
        return reference.oid || reference.$id || reference._id || reference
    }

    return reference
}

async function populateProductReferences(productRecords) {
    const featureIds = productRecords.map(product => getReferenceId(product.feature)).filter(Boolean)
    const ownerIds = productRecords.map(product => getReferenceId(product.productOwner)).filter(Boolean)

    const [features, owners] = await Promise.all([
        productFeatures.find({ _id: { $in: featureIds } }).lean(),
        users.find({ _id: { $in: ownerIds } }).lean()
    ])

    const featuresById = new Map(features.map(feature => [feature._id.toString(), feature]))
    const ownersById = new Map(owners.map(owner => [owner._id.toString(), owner]))

    return productRecords.map(product => {
        const featureId = getReferenceId(product.feature)
        const ownerId = getReferenceId(product.productOwner)

        return {
            ...product,
            feature: featureId ? featuresById.get(featureId.toString()) || null : null,
            productOwner: ownerId ? ownersById.get(ownerId.toString()) || null : null
        }
    })
}

module.exports = { getReferenceId, populateProductReferences }
