import PropTypes from 'prop-types';
import Sidebar from '../admin/Sidebar';
import TopBar from '../admin/TopBar';
import usePageFadeIn from '../../hooks/usePageFadeIn';
import { cn } from '../../utils/cn';

export function AdminLayout({ children, className }) {
  const isVisible = usePageFadeIn();

  return (
    <div className={cn('min-h-screen bg-background text-textPrimary', className)}>
      <Sidebar />
      <div className="pl-16 lg:pl-56">
        <TopBar />
        <main
          className={cn(
            'page-fade min-h-screen bg-surface px-6 pb-10 pt-24 lg:px-10',
            isVisible && 'page-fade--visible',
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

AdminLayout.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default AdminLayout;
