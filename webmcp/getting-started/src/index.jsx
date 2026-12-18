import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { DocumentEditorContainerComponent, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import './index.css';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';
WebMcp.Inject(DocumentEditorWebMcp);
DocumentEditorContainerComponent.Inject(Ribbon);

// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});

// tslint:disable:max-line-length
const WebMCPApp = () => {
  let container;
  React.useEffect(() => {
    if(container){  
        container.documentEditor.documentName = 'WebMCP Tool Demo';
        WebMcp.register(container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(container.documentEditor).map(t => t.name) });
    }
    document.title = 'WebMCP Tool Demo - DocumentEditorContainer'; 
  }, []);

  return (
     <div style={{ height: 'calc(100vh - 16px)' }}>
        <DocumentEditorContainerComponent
          id="container"
          ref={(scope) => { container = scope; }}
          serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
          height="100%"
          enableToolbar={true}
          toolbarMode="Ribbon"
        >
        </DocumentEditorContainerComponent>      
    </div>
  );
};
export default WebMCPApp;
createRoot(document.getElementById('sample')).render(<WebMCPApp />);
