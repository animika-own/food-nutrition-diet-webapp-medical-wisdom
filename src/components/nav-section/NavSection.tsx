import PropTypes from 'prop-types'
import { NavLink as RouterLink } from 'react-router-dom'
// @mui
import { Box, List, ListItemIcon, ListItemText } from '@mui/material'
//
import { StyledNavItem } from './styles'
import React from 'react'
import { NavDrawer } from 'layouts/dashboard/nav/Model'

// ----------------------------------------------------------------------

NavSection.propTypes = {
  data: PropTypes.array,
}

export default function NavSection({ data = [] as NavDrawer[], ...other }) {
  console.log('data', data)
  return (
    <Box {...other}>
      <List disablePadding sx={{ p: 1 }}>
        {data.map((item: NavDrawer) => (
          <NavItem key={item.title} item={item} />
        ))}
      </List>
    </Box>
  )
}

// ----------------------------------------------------------------------

NavItem.propTypes = {
  item: PropTypes.object,
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function NavItem(item: NavDrawer | any) {
  return (
    <StyledNavItem
      component={RouterLink}
      to={item.item.path}
      sx={{
        '&.active': {
          color: 'text.primary',
          bgcolor: 'action.selected',
          fontWeight: 'fontWeightBold',
        },
      }}
      style={{ paddingLeft: '2px', paddingRight: '2px' }}
    >
      <ListItemIcon>{item.item.icon}</ListItemIcon>
      <ListItemText disableTypography primary={item.item.title} />
    </StyledNavItem>
  )
}
