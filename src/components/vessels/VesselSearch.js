import React, { useState } from "react";
import { TextField, MenuItem, Grid, Paper } from "@mui/material";

const VesselSearch = ({ vessels, setFilteredVessels }) => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [flag, setFlag] = useState("");
  const [status, setStatus] = useState("");

  const filterVessels = (searchValue, typeValue, flagValue, statusValue) => {
    let filtered = vessels.filter(v =>
      v.name.toLowerCase().includes(searchValue.toLowerCase()) &&
      (typeValue ? v.type === typeValue : true) &&
      (flagValue ? v.flag === flagValue : true) &&
      (statusValue ? v.status === statusValue : true)
    );
    setFilteredVessels(filtered);
  };

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            label="Search Vessel"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              filterVessels(e.target.value, type, flag, status);
            }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="Type"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              filterVessels(search, e.target.value, flag, status);
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Cargo">Cargo</MenuItem>
            <MenuItem value="Tanker">Tanker</MenuItem>
            <MenuItem value="Passenger">Passenger</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="Flag"
            value={flag}
            onChange={(e) => {
              setFlag(e.target.value);
              filterVessels(search, type, e.target.value, status);
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="India">India</MenuItem>
            <MenuItem value="Singapore">Singapore</MenuItem>
            <MenuItem value="UK">UK</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={3}>
          <TextField
            select
            fullWidth
            label="Status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              filterVessels(search, type, flag, e.target.value);
            }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Idle">Idle</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default VesselSearch;
