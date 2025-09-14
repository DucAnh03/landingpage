import Header from '../../components/Header';
export const metadata = { title: 'Blog' };
export default function Page() {
  return (<>
    <Header />
    <main className="container section-pad">
      <h1>Blog</h1>
      <p>Trang nội dung đang cập nhật.</p>
    </main>
  </>);
}
