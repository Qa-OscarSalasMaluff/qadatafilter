function applyFilter(data, condition) {

    const { field, operator, value } = condition;

    const fieldValue = data[field];

    if (fieldValue === undefined || fieldValue === null) {
        return false;
    }

    switch (operator) {

        case ">":
            return Number(fieldValue) > Number(value);

        case ">=":
            return Number(fieldValue) >= Number(value);

        case "<":
            return Number(fieldValue) < Number(value);

        case "<=":
            return Number(fieldValue) <= Number(value);

        case "===":
            return fieldValue === value;

        case "!==":
            return fieldValue !== value;

        default:
            throw new Error(`Operador no soportado: ${operator}`);

    }

}

module.exports = applyFilter;