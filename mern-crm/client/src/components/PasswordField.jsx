import { useState } from 'react';
import FormField from './FormField.jsx';

export default function PasswordField(props) {
  const [visible, setVisible] = useState(false);

  return (
    <FormField
      {...props}
      type={visible ? 'text' : 'password'}
      action={
        <button
          type="button"
          className="text-link cursor-pointer text-sm"
          onClick={() => setVisible((current) => !current)}
          aria-label={`${visible ? 'Hide' : 'Show'} ${props.label.toLowerCase()}`}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      }
    />
  );
}
