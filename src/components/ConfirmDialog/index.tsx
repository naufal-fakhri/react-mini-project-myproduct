import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

const StyledPaper = styled(Paper)({
  borderRadius: "16px",
  background: "#FFFFFF",
  backdropFilter: "blur(20px)",
  border: "1px solid #EDEDF2",
  boxShadow: "0 4px 6px -1px #F0F0F5, 0 10px 40px -4px #EBEBF5",
  minWidth: 380,
});

const TitleWrapper = styled(DialogTitle)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
});

const IconBox = styled(Box)({
  width: 40,
  height: 40,
  borderRadius: "12px",
  backgroundColor: "#FFF4E5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const TitleText = styled(Typography)({
  fontWeight: 600,
});

const MessageText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

const ActionsWrapper = styled(DialogActions)({
  padding: "20px",
});

const CancelButton = styled(Button)({
  borderColor: "#EBEBF5",
  color: "#5A5A7A",
  "&:hover": {
    borderColor: "#D9D9DF",
    backgroundColor: "#F8F8FA",
  },
});

const ConfirmBtn = styled(Button)({
  background: "#FF6B6B",
  boxShadow: "0 4px 14px #FFD1D1",
  "&:hover": {
    background: "#E55C5C",
    boxShadow: "0 6px 20px #FFB3B3",
  },
});

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title = "Confirm Action",
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <Dialog open={open} onClose={onCancel}>
      <StyledPaper>
        <TitleWrapper>
          <IconBox>
            <WarningAmberRoundedIcon sx={{ color: "#FFB347" }} />
          </IconBox>
          <TitleText variant="h6">{title}</TitleText>
        </TitleWrapper>
        <DialogContent>
          <MessageText variant="body1">{message}</MessageText>
        </DialogContent>
        <ActionsWrapper>
          <CancelButton onClick={onCancel} variant="outlined">
            {cancelLabel}
          </CancelButton>
          <ConfirmBtn
            onClick={onConfirm}
            variant="contained"
            color="error"
            disabled={loading}
          >
            {confirmLabel}
          </ConfirmBtn>
        </ActionsWrapper>
      </StyledPaper>
    </Dialog>
  );
};

export default ConfirmDialog;
