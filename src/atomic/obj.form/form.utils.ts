import type { ArrayFieldRulesType, RulesType } from '@atomic/obj.form/form.model';
import type { FieldValues } from 'react-hook-form';

export const getRulesFromValidators = <T extends FieldValues>(
  validators: RulesType<T>[] | ArrayFieldRulesType<T>[],
) => {
  if (!validators) {
    return {};
  }

  const rules: RulesType<T> & { validate?: Record<string, any> } = {};

  for (const [index, rule] of validators.entries()) {
    if (rule.validate) {
      const validateKey = `validate_${index}`;
      if (typeof rule.validate === 'function') {
        if (!rules.validate) {
          rules.validate = {};
        }
        rules.validate[validateKey] = rule.validate;
      } else {
        if (!rules.validate) {
          rules.validate = {};
        }
        Object.assign(rules.validate, rule.validate);
      }
    } else {
      Object.assign(rules, rule);
    }
  }

  return rules;
};
