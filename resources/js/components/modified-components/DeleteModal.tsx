"use client";
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";

type DeleteModalProps = {
    open : boolean,
    onClose : () => void,
    onConfirm? : () => void,
    deleteMessage? : string,
};

export function DeleteModal({ 
  open,
  onClose,
  onConfirm,
  deleteMessage = 'Are you sure you want to delete?' 
  } : DeleteModalProps) {

  // const [openModal, setOpenModal] = useState(true);
  // const [ selectedId, setSelectdId ] = useState<number | null> (null)

  return (
    <>
      {/* <Button show={open} onClose={onClose}>Toggle modal</Button> */}
      <Modal show={open} size="md" onClose={onClose} popup>
        <ModalHeader />
        <ModalBody>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              { deleteMessage }
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="red" onClick={onConfirm} className="cursor-pointer">
                Yes, I'm sure
              </Button>
              <Button color="alternative" onClick={onClose} className="cursor-pointer">
                No, cancel
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
}
