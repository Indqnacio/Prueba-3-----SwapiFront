import { AnimatePresence, motion } from 'framer-motion';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { ReactNode } from 'react';
import { IoMdClose } from 'react-icons/io';

export default NiceModal.create(({ children, title = "Titulo", icon }: { children: ReactNode, title: string, icon?: ReactNode }) => {
    const modal = useModal();

    return (
        <AnimatePresence onExitComplete={() => modal.remove()}>
            {modal.visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="absolute top-0 z-50 bg-white/30 h-full w-full"
                    onClick={() => modal.hide()}
                >
                    <motion.div
                        initial={{ x: '100%', y: '-50%' }}
                        animate={{ x: 0, y: '-50%' }}
                        exit={{ x: '100%', y: '-50%' }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="fixed top-1/2 right-3 z-51 shadow bg-white rounded p-4 w-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className='w-full'>
                            <h1 className='flex flex-row items-center gap-2 text-indigo-500 font-bold text-2xl'>
                                {icon}{title}
                            </h1>

                            <button
                                className="text-gray-600 absolute right-3 top-3 w-fit h-fit hover:text-indigo-500 font-bold cursor-pointer hover:scale-110 transition"
                                onClick={() => modal.hide()}
                                title="Cerrar"
                            >
                                <IoMdClose size={24} />
                            </button>
                        </div>
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
});