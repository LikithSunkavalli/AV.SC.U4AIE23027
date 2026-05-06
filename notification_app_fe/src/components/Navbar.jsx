import { Box, Button } from '@mui/material';

function Navbar({ setPage }) {

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        marginBottom: 3
      }}
    >
      <Button
        variant="contained"
        onClick={() => setPage('all')}
      >
        All Notifications
      </Button>

      <Button
        variant="contained"
        onClick={() => setPage('priority')}
      >
        Priority Notifications
      </Button>
    </Box>
  );
}

export default Navbar;