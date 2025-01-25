import { ref, reactive } from 'vue'

export function useFormValidation(rules) {
  const errors = reactive({})
  const isValid = ref(true)

  const validate = (data) => {
    Object.keys(errors).forEach(key => delete errors[key])
    isValid.value = true

    Object.keys(rules).forEach(field => {
      const fieldRules = rules[field]
      const value = data[field]

      fieldRules.forEach(rule => {
        if (rule.required && !value) {
          errors[field] = rule.message || `${field} 是必填项`
          isValid.value = false
        } else if (rule.pattern && !rule.pattern.test(value)) {
          errors[field] = rule.message || `${field} 格式不正确`
          isValid.value = false
        } else if (rule.validator) {
          const result = rule.validator(value)
          if (result !== true) {
            errors[field] = result
            isValid.value = false
          }
        }
      })
    })

    return isValid.value
  }

  const clearErrors = () => {
    Object.keys(errors).forEach(key => delete errors[key])
    isValid.value = true
  }

  return {
    errors,
    isValid,
    validate,
    clearErrors
  }
} 