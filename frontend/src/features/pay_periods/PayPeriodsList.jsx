import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { PayPeriodsAPI } from './services/api';

const PayPeriodsList = () => {
    const columns = [
        { header: 'Year', key: 'year' },
        { header: 'Payroll Type', key: 'payroll_type' }
    ];

    return (
        <GenericList 
            title="Pay Periods" 
            api={PayPeriodsAPI} 
            columns={columns} 
            basePath="/pay-periods" 
            breadcrumbs={['Pay Periods', 'List']}
        />
    );
};

export default PayPeriodsList;
