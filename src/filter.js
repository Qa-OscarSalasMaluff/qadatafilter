function evaluateCondition(data, condition) {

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

function applyFilter(data, filterConfig) {

    const { logic, conditions } = filterConfig;

    if (!Array.isArray(conditions) || conditions.length === 0) {
        throw new Error("No hay condiciones configuradas");
    }

    switch (logic) {

        case "AND":
            return conditions.every(condition =>
                evaluateCondition(data, condition)
            );

        case "OR":
            return conditions.some(condition =>
                evaluateCondition(data, condition)
            );

        default:
            throw new Error(`Lógica no soportada: ${logic}`);
    }
}

module.exports = applyFilter;