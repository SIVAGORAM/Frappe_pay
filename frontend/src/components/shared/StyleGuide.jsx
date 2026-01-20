import React from 'react';
import { AppLayout } from '../layout/AppLayout';

const StyleGuide = () => {
    return (
        <AppLayout>
            <div className="flex-1 overflow-y-auto bg-gray-50 p-8">
                <div className="max-w-4xl mx-auto space-y-10">
                    
                    {/* Header */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900">Global Design System</h1>
                        <p className="text-gray-500">Standardized styles for Payroll App</p>
                    </div>

                    {/* Colors */}
                    <section className="card p-6">
                        <h2 className="mb-4 pb-2 border-b">Color Palette</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <ColorSwatch name="Primary" color="bg-primary" code="#008EC0" />
                            <ColorSwatch name="Primary Light" color="bg-primary-light" code="#33A5CD" />
                            <ColorSwatch name="Secondary" color="bg-secondary" code="#6c757d" />
                            <ColorSwatch name="Success" color="bg-success" code="#28a745" />
                            <ColorSwatch name="Danger" color="bg-danger" code="#dc3545" />
                            <ColorSwatch name="Warning" color="bg-warning" code="#ffc107" />
                            <ColorSwatch name="Gray 50" color="bg-gray-50" code="#f9fafb" text="text-gray-800" />
                            <ColorSwatch name="Gray 800" color="bg-gray-800" code="#1f2937" />
                        </div>
                    </section>

                    {/* Typography */}
                    <section className="card p-6">
                        <h2 className="mb-4 pb-2 border-b">Typography</h2>
                        <div className="space-y-4">
                            <div>
                                <h1 className="border-l-4 border-primary pl-4">Heading 1 (h1) - Inter Semibold</h1>
                                <code className="text-xs text-gray-400 ml-5 block mt-1">text-2xl font-semibold</code>
                            </div>
                            <div>
                                <h2 className="border-l-4 border-secondary pl-4">Heading 2 (h2) - Section Title</h2>
                                <code className="text-xs text-gray-400 ml-5 block mt-1">text-xl font-semibold</code>
                            </div>
                            <div>
                                <h3 className="border-l-4 border-gray-300 pl-4">Heading 3 (h3) - Subsection</h3>
                                <code className="text-xs text-gray-400 ml-5 block mt-1">text-lg font-semibold</code>
                            </div>
                            <div>
                                <p className="text-gray-600 leading-relaxed">
                                    <strong>Body Text:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Buttons */}
                    <section className="card p-6">
                        <h2 className="mb-4 pb-2 border-b">Buttons</h2>
                        <div className="space-y-6">
                            <div className="flex flex-wrap gap-4 items-center">
                                <button className="btn btn-primary">Primary Action</button>
                                <CodeSnippet code='className="btn btn-primary"' />
                            </div>
                            <div className="flex flex-wrap gap-4 items-center">
                                <button className="btn btn-secondary">Secondary</button>
                                <CodeSnippet code='className="btn btn-secondary"' />
                            </div>
                            <div className="flex flex-wrap gap-4 items-center">
                                <button className="btn btn-danger">Delete Item</button>
                                <CodeSnippet code='className="btn btn-danger"' />
                            </div>
                             <div className="flex flex-wrap gap-4 items-center">
                                <button className="btn btn-toolbar">Toolbar Button</button>
                                <CodeSnippet code='className="btn btn-toolbar"' />
                            </div>
                        </div>
                    </section>

                    {/* Form Elements (Exact Setup Page Match) */}
                    <section className="card p-6">
                        <h2 className="mb-4 pb-2 border-b">Form Elements (Setup UI Pattern)</h2>
                        <div className="space-y-4 max-w-4xl">
                            
                            {/* Example Field 1 */}
                            <div className="space-y-2">
                                <div className="p-4 border border-dashed border-gray-200 rounded">
                                    <div className="form-group">
                                        <div className="form-label">Name</div>
                                        <div className="form-separator">:</div>
                                        <div className="form-control-container">
                                            <input type="text" className="input-field" defaultValue="Setup Name" />
                                        </div>
                                    </div>
                                </div>
                                <CodeSnippet code={`<div className="form-group">
  <div className="form-label">Label</div>
  <div className="form-separator">:</div>
  <div className="form-control-container">
    <input type="text" className="input-field" />
  </div>
</div>`} />
                            </div>

                        </div>
                    </section>

                    {/* Components */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-bold">Complex Components</h2>
                        
                        {/* Card Component */}
                        <div className="card max-w-md">
                            <div className="card-header">
                                <span>Card Title</span>
                                <span className="badge badge-success">Active</span>
                            </div>
                            <div className="card-body">
                                <p className="text-sm text-gray-600 mb-4">
                                    This is a standardized card component using <code className="bg-gray-100 px-1 rounded">.card</code> classes.
                                </p>
                                <div className="flex justify-end gap-2">
                                    <button className="btn btn-secondary btn-sm">Cancel</button>
                                    <button className="btn btn-primary btn-sm">Confirm</button>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </AppLayout>
    );
};

const ColorSwatch = ({ name, color, code, text = "text-white" }) => (
    <div className={`h-24 rounded-lg shadow-sm flex flex-col justify-end p-3 ${color} ${text}`}>
        <span className="font-bold text-sm">{name}</span>
        <span className="text-xs opacity-80 uppercase">{code}</span>
    </div>
);

const CodeSnippet = ({ code }) => (
    <div className="bg-gray-800 text-gray-200 text-xs font-mono p-3 rounded select-all cursor-text overflow-x-auto shadow-inner">
        <pre>{code}</pre>
    </div>
);

export default StyleGuide;
