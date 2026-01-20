import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { PayrollUnitsAPI } from './services/api';

const PayrollUnitsList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Major Unit', key: 'major_unit' },
        { header: 'Value', key: 'value' }
    ];

    return (
        <GenericList 
            title="Payroll Units" 
            api={PayrollUnitsAPI} 
            columns={columns} 
            basePath="/payroll-units" 
            breadcrumbs={['Payroll Units', 'List']}
        />
    );
};

export default PayrollUnitsList;
