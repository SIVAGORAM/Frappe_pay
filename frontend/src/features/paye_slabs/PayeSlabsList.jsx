import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { PayeSlabsAPI } from './services/api';

const PayeSlabsList = () => {
    const columns = [
        { header: 'Year', key: 'year' },
        { header: 'Payroll Type', key: 'payroll_type' },
        { header: 'Relief (Monthly)', key: 'paye_refliefmonthly' }
    ];

    return (
        <GenericList 
            title="Paye Slabs" 
            api={PayeSlabsAPI} 
            columns={columns} 
            basePath="/paye-slabs" 
            breadcrumbs={['Paye Slabs', 'List']}
        />
    );
};

export default PayeSlabsList;
