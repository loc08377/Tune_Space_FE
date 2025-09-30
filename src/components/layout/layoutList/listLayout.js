

function ListLayout({ title, content }) {
  return (
    <div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="text-white">{title}</h1>
        <a className="text-decoration-none fs-4" href="/aaa">
          Tất cả
        </a>
      </div>

      <div className='justify-content-between align-items-center'>
        {content}
      </div>
      
    </div>
  );
}

export default ListLayout;
