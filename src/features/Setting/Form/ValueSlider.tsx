import { Slider } from 'antd';
import { memo } from 'react';
import { Flexbox } from 'react-layout-kit';

interface ValueSliderProps {
  max: number;
  min: number;
  onChange?: (value: number) => void;
  step: number;
  unit?: string;
  value?: number;
}

/** A slider with its value beside it: the form fills value and onChange. */
const ValueSlider = memo<ValueSliderProps>(({ unit = '', value, ...rest }) => (
  <Flexbox align={'center'} gap={12} horizontal style={{ width: 280 }}>
    <Slider style={{ flex: 1 }} tooltip={{ open: false }} value={value} {...rest} />
    <span style={{ fontVariantNumeric: 'tabular-nums', minWidth: 44, opacity: 0.75, textAlign: 'end' }}>
      {value}
      {unit}
    </span>
  </Flexbox>
));

export default ValueSlider;
