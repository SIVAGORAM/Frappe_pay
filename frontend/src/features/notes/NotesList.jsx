import React from 'react';
import { GenericList } from '../../components/shared/GenericList';
import { NotesAPI } from './services/api';

const NotesList = () => {
    const columns = [
        { header: 'Remark', key: 'new_remark' }
    ];

    return (
        <GenericList 
            title="Notes" 
            api={NotesAPI} 
            columns={columns} 
            basePath="/notes" 
            breadcrumbs={['Notes', 'Configuration', 'Notes List']}
        />
    );
};

export default NotesList;
