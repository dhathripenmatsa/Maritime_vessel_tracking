import React, { useState } from "react";
import { Button } from "@mui/material";

const SubscribeButton = ({ vesselName }) => {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <Button
      size="small"
      variant={subscribed ? "contained" : "outlined"}
      sx={{ mt: 1 }}
      onClick={() => setSubscribed(!subscribed)}
    >
      {subscribed ? "Subscribed" : "Subscribe Alerts"}
    </Button>
  );
};

export default SubscribeButton;
