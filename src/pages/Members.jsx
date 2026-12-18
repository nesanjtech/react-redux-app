import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteMember } from '../redux/memberSlice';
import PageHeader from '../components/PageHeader';
import { useNavigate } from 'react-router-dom';

export default function Members() {
  const members = useSelector((state) => state.members.items);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [pendingDelete, setPendingDelete] = useState(null);

  const confirmDelete = () => {
    if (pendingDelete) dispatch(deleteMember(pendingDelete.id));
    setPendingDelete(null);
  };

  const handleNavigate = () => {
    navigate('/form')
  }

  return (
    <main className="container py-5">
      <PageHeader eyebrow="YOUR DIRECTORY" title="Members" description="All member details submitted through the registration form appear here." />
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 mb-0">Member records</h2><span className="count-pill">{members.length} {members.length === 1 ? 'member' : 'members'}</span>
      </div>
      {members.length === 0 ? (
        <section className="content-card empty-state">
            <div className="empty-icon" onClick={handleNavigate}>＋</div>
            <h3 className="h5">No members yet</h3>
            <p className="mb-0">Submit the registration form to add your first member.</p>
            </section>
      ) : (
        <div className="row g-3">
          {members.map((member) => (
            <div className="col-md-6 col-xl-4" key={member.id}>
              <article className="member-card h-100">
                <div className="d-flex align-items-start justify-content-between gap-2">
                  <div className="member-avatar">{member.name.charAt(0).toUpperCase()}</div>
                  <button className="btn btn-sm btn-outline-danger" type="button" onClick={() => setPendingDelete(member)}>Delete</button>
                </div>
                <h3 className="h5 mt-3 mb-1">{member.name}</h3>
                <p className="text-secondary small mb-3">{member.email}</p>
                <div className="member-detail"><span>Age</span><strong>{member.age}</strong></div>
                <div className="member-detail align-items-start"><span>Address</span><strong className="text-end">{member.address}</strong></div>
              </article>
            </div>
          ))}
        </div>
      )}

      {pendingDelete && (
        <div className="modal-backdrop-custom" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingDelete(null); }}>
          <div className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <div className="confirm-icon">!</div>
            <h2 id="delete-title" className="h5">Delete this member?</h2>
            <p className="text-secondary">Are you sure you want to delete <strong>{pendingDelete.name}</strong>? This action cannot be undone.</p>
            <div className="d-flex justify-content-end gap-2 mt-4">
              <button className="btn btn-light border" onClick={() => setPendingDelete(null)} type="button">No, keep</button>
              <button className="btn btn-danger" onClick={confirmDelete} type="button">Yes, delete</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
