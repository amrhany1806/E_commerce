const generalMessages = (entity: string) => ({

    notFound: `${entity} Not Found`,
    alreadyExist: `${entity} Already Exist`,
    created: `${entity} Created`,
    updated: `${entity} Updated`,
    deleted: `${entity} Deleted`,
    failToCreate: `Failed To Create ${entity}`,
})

export const message = {
    Category: { ...generalMessages("Category") },
    Brand: { ...generalMessages("Brand") },
    Product: { ...generalMessages("Product") },
    Coupon: { ...generalMessages("Coupon") },
    Cart:{...generalMessages("Cart")}

}