import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Checkbox,
  Chip,
  Container,
  Alert,
  InputAdornment,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material';
import {
  Add,
  Delete,
  Edit,
  Search,
  Clear,
  CheckCircle,
  RadioButtonUnchecked,
  FilterList,
  Event
} from '@mui/icons-material';
import { todosAPI } from '../api/todos';

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [newTodoDate, setNewTodoDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [editingTodo, setEditingTodo] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editText, setEditText] = useState('');
  const [editDate, setEditDate] = useState('');

  // Load todos on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setLoading(true);
    try {
      const data = await todosAPI.getTodos();
      setTodos(data);
    } catch (err) {
      setError('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const todoData = { 
        title: newTodo.trim(),
        dueDate: newTodoDate ? new Date(newTodoDate) : null
      };
      const todo = await todosAPI.createTodo(todoData);
      setTodos([...todos, todo]);
      setNewTodo('');
      setNewTodoDate('');
    } catch (err) {
      setError('Failed to add todo');
    }
  };

  const handleToggleTodo = async (id, completed) => {
    try {
      const updatedTodo = await todosAPI.toggleTodo(id, !completed);
      setTodos(todos.map(todo => 
        todo._id === id ? updatedTodo : todo
      ));
    } catch (err) {
      setError('Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await todosAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      setError('Failed to delete todo');
    }
  };

  const handleEditTodo = async () => {
    if (!editText.trim()) return;

    try {
      const updatedTodo = await todosAPI.updateTodo(editingTodo._id, { 
        title: editText.trim(),
        dueDate: editDate ? new Date(editDate) : null
      });
      setTodos(todos.map(todo => 
        todo._id === editingTodo._id ? updatedTodo : todo
      ));
      setEditDialogOpen(false);
      setEditingTodo(null);
      setEditText('');
      setEditDate('');
    } catch (err) {
      setError('Failed to update todo');
    }
  };

  const openEditDialog = (todo) => {
    try {
      setEditingTodo(todo);
      setEditText(todo.title);
      if (todo.dueDate) {
        const date = new Date(todo.dueDate);
        if (!isNaN(date.getTime())) {
          setEditDate(date.toISOString().split('T')[0]);
        } else {
          setEditDate('');
        }
      } else {
        setEditDate('');
      }
      setEditDialogOpen(true);
    } catch (error) {
      console.error('Error opening edit dialog:', error);
      setEditingTodo(todo);
      setEditText(todo.title);
      setEditDate('');
      setEditDialogOpen(true);
    }
  };

  // Filter and search todos
  const filteredTodos = todos.filter(todo => {
    try {
      const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = 
        filter === 'all' ? true :
        filter === 'active' ? !todo.completed :
        filter === 'completed' ? todo.completed :
        filter === 'overdue' ? !todo.completed && todo.dueDate && isOverdue(todo.dueDate) : true;
      
      return matchesSearch && matchesFilter;
    } catch (error) {
      console.error('Error filtering todo:', error);
      return false;
    }
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;
  const overdueCount = todos.filter(todo => {
    try {
      return !todo.completed && todo.dueDate && isOverdue(todo.dueDate);
    } catch (error) {
      console.error('Error calculating overdue count:', error);
      return false;
    }
  }).length;

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return null;
      return date.toLocaleDateString();
    } catch (error) {
      console.error('Error formatting date:', error);
      return null;
    }
  };

  // Check if todo is overdue
  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const due = new Date(dueDate);
      if (isNaN(due.getTime())) return false;
      due.setHours(0, 0, 0, 0);
      return due < today;
    } catch (error) {
      console.error('Error checking overdue status:', error);
      return false;
    }
  };

  return (
    <Box sx={{ width: '100%', px: { xs: 2, sm: 3, md: 4 } }}>
      <Box sx={{ py: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ mb: 4, fontWeight: 'bold', color: 'primary.main' }}
        >
          Todo List
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Add Todo Form */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2 }}>
          <Box component="form" onSubmit={handleAddTodo}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={5}>
                <TextField
                  fullWidth
                  label="Add new todo"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  placeholder="What needs to be done?"
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Due Date (optional)"
                  value={newTodoDate}
                  onChange={(e) => setNewTodoDate(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Event color="action" />
                      </InputAdornment>
                    ),
                  }}
                  disabled={loading}
                />
              </Grid>
              <Grid item xs={12} sm={12} md={3}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={!newTodo.trim() || loading}
                  startIcon={<Add />}
                  sx={{ height: 56 }}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        {/* Search and Filter */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, mb: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 2 }}>
            <TextField
              fullWidth
              label="Search todos"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
                endAdornment: searchTerm && (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setSearchTerm('')}>
                      <Clear />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <FormControl sx={{ minWidth: { xs: '100%', sm: 200 } }}>
              <InputLabel>Filter</InputLabel>
              <Select
                value={filter}
                label="Filter"
                onChange={(e) => setFilter(e.target.value)}
                startAdornment={<FilterList />}
              >
                <MenuItem value="all">All ({todos.length})</MenuItem>
                <MenuItem value="active">Active ({activeCount})</MenuItem>
                <MenuItem value="completed">Completed ({completedCount})</MenuItem>
                <MenuItem value="overdue">Overdue ({overdueCount})</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Filter Tabs */}
          <Tabs
            value={filter}
            onChange={(e, newValue) => setFilter(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label={`All (${todos.length})`} value="all" />
            <Tab label={`Active (${activeCount})`} value="active" />
            <Tab label={`Completed (${completedCount})`} value="completed" />
            <Tab label={`Overdue (${overdueCount})`} value="overdue" />
          </Tabs>
        </Paper>

        {/* Todo List */}
        <Paper elevation={3} sx={{ borderRadius: 2 }}>
          {loading ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography>Loading todos...</Typography>
            </Box>
          ) : filteredTodos.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                {searchTerm || filter !== 'all' 
                  ? 'No todos match your search/filter criteria'
                  : 'No todos yet. Add one above!'
                }
              </Typography>
            </Box>
          ) : (
            <List>
              {filteredTodos.map((todo) => (
                <ListItem
                  key={todo._id}
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    '&:last-child': { borderBottom: 'none' },
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'flex-start', sm: 'center' },
                    py: { xs: 2, sm: 1 }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', mb: { xs: 1, sm: 0 } }}>
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo._id, todo.completed)}
                      icon={<RadioButtonUnchecked />}
                      checkedIcon={<CheckCircle />}
                      color="primary"
                    />
                    <ListItemText
                      primary={
                        <Typography
                          sx={{
                            textDecoration: todo.completed ? 'line-through' : 'none',
                            color: todo.completed ? 'text.secondary' : 'text.primary'
                          }}
                        >
                          {todo.title}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mt: 0.5 }}>
                          <Chip
                            label={todo.completed ? 'Completed' : 'Active'}
                            size="small"
                            color={todo.completed ? 'success' : 'default'}
                            variant="outlined"
                          />
                          {todo.dueDate && (
                            <Chip
                              label={`Due: ${formatDate(todo.dueDate) || 'Invalid Date'}`}
                              size="small"
                              color={isOverdue(todo.dueDate) && !todo.completed ? 'error' : 'primary'}
                              variant="outlined"
                              icon={<Event />}
                            />
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {new Date(todo.createdAt).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                  </Box>
                  <ListItemSecondaryAction sx={{ position: { xs: 'static', sm: 'absolute' }, right: { sm: 0 } }}>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        onClick={() => openEditDialog(todo)}
                        size="small"
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteTodo(todo._id)}
                        color="error"
                        size="small"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}
        </Paper>

        {/* Edit Dialog */}
        <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Todo</DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 1 }}>
              <TextField
                autoFocus
                margin="dense"
                label="Todo title"
                fullWidth
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                sx={{ mb: 2 }}
              />
              <TextField
                margin="dense"
                type="date"
                label="Due Date (optional)"
                fullWidth
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Event color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditTodo} variant="contained" disabled={!editText.trim()}>
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default TodoList; 