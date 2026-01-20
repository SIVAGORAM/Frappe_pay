import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { AddDocumentsAPI } from './services/api';

const DocumentsList = () => {
    const columns = [
        { header: 'Name', key: 'name1' },
        { header: 'Type', key: 'type' },
        { header: 'Description', key: 'description' }
    ];

    return (
        <GenericList 
            title="Documents" 
            api={AddDocumentsAPI} 
            columns={columns} 
            basePath="/documents" 
            breadcrumbs={['Documents', 'List']}
        />
    );
};

export default DocumentsList;
