import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore(state => state.nodes);
    const edges = useStore(state => state.edges);

    const handleSubmit = async () => {
        const payload = { nodes, edges };

        const response = await fetch('https://vectorshift-backend-bmi6.onrender.com/pipelines/parse', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        const result = await response.json();
        alert(` Result:\n- Nodes: ${result.num_nodes}\n- Edges: ${result.num_edges}\n- Is DAG: ${result.is_dag}`);
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
};
