import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar, { type SnackbarOrigin } from '@mui/material/Snackbar';

export default function ToastNotify() {
  const [open, setOpen] = React.useState<any>({
    open: false,
    vertical: 'top',
    horizontal: 'center',
  });

const handleClick = (newState: SnackbarOrigin) => () => {
    setOpen({ ...newState, open: true });
  };

  // const handleClose = (
  //   event: React.SyntheticEvent | Event,
  //   reason?: SnackbarCloseReason,
  // ) => {
  //   if (reason === 'clickaway') {
  //     return;
  //   }

  //   setOpen(false);
  // };

  return (
    <div>
      <Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={5000}
        // onClose={handleClose}
        message="This Snackbar will be dismissed in 5 seconds."
      />
    </div>
  );
}
