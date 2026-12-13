
export function formatErrors(validationErrors: any[], errors: Record<string, any> = {}) {
    
    validationErrors.forEach((error) => {
        if(error.constraints) {
            errors[error.property] = Object.values(error.constraints);
        }
        if(error.children?.length){
            errors[error.property] = {};
            formatErrors(error.children, errors[error.property]);
        }
    });
    return errors;
}