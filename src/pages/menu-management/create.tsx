/**
 * Menu Management Create Page
 * 菜單管理創建頁面
 */

import React from 'react';
import { Create } from '@refinedev/mui';
import { useForm } from '@refinedev/react-hook-form';
import { Box, TextField } from '@mui/material';

export const MenuManagementCreate = () => {
    const {
        saveButtonProps,
        refineCore: { formLoading },
        register,
        formState: { errors: formErrors },
    } = useForm({});

    // Type assertion for form errors
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errors = formErrors as any;

    return (
        <Create isLoading={formLoading} saveButtonProps={saveButtonProps}>
            <Box
                component="form"
                sx={{ display: 'flex', flexDirection: 'column' }}
                autoComplete="off"
            >
                <TextField
                    {...register('name', {
                        required: 'This field is required',
                    })}
                    error={!!errors?.name}
                    helperText={errors?.name?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    label="Name"
                    name="name"
                    placeholder="blog_posts"
                />
                <TextField
                    {...register('label', {
                        required: 'This field is required',
                    })}
                    error={!!errors?.label}
                    helperText={errors?.label?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    label="Label"
                    name="label"
                    placeholder="Blog Posts"
                />
                <TextField
                    {...register('path', {
                        required: 'This field is required',
                    })}
                    error={!!errors?.path}
                    helperText={errors?.path?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    label="Path"
                    name="path"
                    placeholder="/blog-posts"
                />
                <TextField
                    {...register('icon')}
                    error={!!errors?.icon}
                    helperText={errors?.icon?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    label="Icon"
                    name="icon"
                    placeholder="article"
                />
                <TextField
                    {...register('order', {
                        valueAsNumber: true,
                    })}
                    error={!!errors?.order}
                    helperText={errors?.order?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    type="number"
                    label="Order"
                    name="order"
                    placeholder="1"
                />
            </Box>
        </Create>
    );
};

