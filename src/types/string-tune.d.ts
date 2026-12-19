import 'react';

declare module 'react' {
  // Type parameter name T must match React's built-in HTMLAttributes<T> declaration
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface HTMLAttributes<T> {
    string?: string;
    'string-id'?: string;
    'string-lerp'?: string;
    'string-strength'?: string;
    'string-radius'?: string;
    'string-parallax'?: string;
    'string-position-strength'?: string;
    'string-max-offset'?: string;
    'string-rotation-strength'?: string;
    'string-rotation-max-angle'?: string;
  }
}

