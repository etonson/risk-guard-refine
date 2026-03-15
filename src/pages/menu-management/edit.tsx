/**
 * Menu Management Edit Page
 * 菜單管理編輯頁面
 */

import React from 'react';
import { Edit } from '@refinedev/mui';
import { useForm } from '@refinedev/react-hook-form';
import { Box, TextField } from '@mui/material';

export const MenuManagementEdit = () => {
    const {
        saveButtonProps,
        register,
        formState: { errors: formErrors },
    } = useForm({});

    // Type assertion for form errors
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const errors = formErrors as any;

    return (
        <Edit saveButtonProps={saveButtonProps}>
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
                />
                <TextField
                    {...register('icon')}
                    error={!!errors?.icon}
                    helperText={errors?.icon?.message}
                    margin="normal"
                    sx={{ width: '100%' }}
                    label="Icon"
                    name="icon"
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
                />
            </Box>
        </Edit>
    );
};

