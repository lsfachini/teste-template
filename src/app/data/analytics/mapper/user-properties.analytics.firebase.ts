import type { AnalyticsUserProperties } from '@app/model';
import type { CustomParams } from 'firebase/analytics';

interface FirebaseUserProperties extends CustomParams {
  sample_property: string;
  sample_nullable_property: string | null;
  sample_boolean_property: string;
}

export const firebaseAnalyticsUserPropertiesMapper = (
  properties: Partial<AnalyticsUserProperties>,
): FirebaseUserProperties => {
  return {
    sample_property: properties.sampleProperty ?? '',
    sample_nullable_property: properties.sampleNullableProperty ?? null,
    sample_boolean_property: properties.sampleBooleanProperty ? 'true' : 'false',
  };
};

export const firebaseAnalyticsUserPropertiesKeyMap: Record<
  keyof AnalyticsUserProperties,
  keyof FirebaseUserProperties
> = {
  sampleProperty: 'sample_property',
  sampleNullableProperty: 'sample_nullable_property',
  sampleBooleanProperty: 'sample_boolean_property',
};
