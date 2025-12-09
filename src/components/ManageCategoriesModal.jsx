import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Typography,
  Divider,
  Alert,
  useMediaQuery,
  useTheme
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/add';
import axios from 'axios';
import { useTaskContext } from '../contexts/TaskContext';
import { theme } from '../theme';

function ManageCategoriesModal({ open, onClose }) {
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { triggerRefresh } = useTaskContext();
  
  useEffect(() => {
    if (open) {
      fetchCategories();
    }
  }, [open]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('https://localhost:7081/api/categories');
      setCategories(response.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError('Failed to load categories');
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      setError('Category name is required');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await axios.post('https://localhost:7081/api/categories', {
        name: newCategoryName
      });

      setNewCategoryName('');
      fetchCategories();
      triggerRefresh('Category added successfully!');
    } catch (err) {
      console.error('Error creating category:', err);
      setError(err.response?.data?.message || 'Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure? Tasks with this category will have it removed.')) {
      return;
    }

    try {
      await axios.delete(`https://localhost:7081/api/categories/${categoryId}`);
      fetchCategories();
      triggerRefresh('Category deleted successfully!');
    } catch (err) {
      console.error('Error deleting category:', err);
      setError('Failed to delete category');
    }
  };

  const getCategoryColor = (categoryName) => {
    return theme.colors.categories[categoryName] || '#757575';
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth fullScreen={useMediaQuery(useTheme().breakpoints.down('sm'))}>
      <DialogTitle>Manage Categories</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        {/* Existing Categories List */}
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Your Categories
        </Typography>
        <List>
          {categories.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
              No categories yet. Create one below!
            </Typography>
          ) : (
            categories.map((category) => (
              <ListItem
                key={category.id}
                secondaryAction={
                  <IconButton 
                    edge="end" 
                    onClick={() => handleDeleteCategory(category.id)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <Box
                  sx={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    bgcolor: getCategoryColor(category.name),
                    mr: 2
                  }}
                />
                <ListItemText primary={category.name} />
              </ListItem>
            ))
          )}
        </List>

        <Divider sx={{ my: 2 }} />

        {/* Add New Category */}
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Add New Category
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Category name (e.g., Work, Personal)"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
            disabled={loading}
          />
          <Button
            variant="contained"
            onClick={handleAddCategory}
            disabled={loading || !newCategoryName.trim()}
            startIcon={<AddIcon />}
          >
            Add
          </Button>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Available colors: Work, Personal, Shopping, Health, Finance, Fitness, Learning, Home
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default ManageCategoriesModal;