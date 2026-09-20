import React from "react";
import {
  Column,
  ElevatedButton,
  HorizontalDivider,
  Host,
  Row,
  SegmentedButton,
  SingleChoiceSegmentedButtonRow,
  Switch,
  Text,
  TextField,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, paddingAll } from "@expo/ui/jetpack-compose/modifiers";
import { ACCENT_OPTIONS } from "@/lib/accent-theme";
import type { NativeProfileEditorProps } from "@/components/native-ui/types";

export function NativeProfileEditor(props: NativeProfileEditorProps) {
  return <NativeProfileEditorForm key={props.formKey} {...props} />;
}

function NativeProfileEditorForm({
  displayName,
  bio,
  accentTheme,
  emailUpdatesEnabled,
  isSaving,
  saveLabel,
  onDisplayNameChange,
  onBioChange,
  onAccentThemeChange,
  onEmailUpdatesEnabledChange,
  onSubmit,
}: NativeProfileEditorProps) {
  const displayNameState = useNativeState(displayName);
  const bioState = useNativeState(bio);

  return (
    <Host
      matchContents={{ vertical: true }}
      style={{
        width: "100%",
        minHeight: 480,
        borderRadius: 26,
        overflow: "hidden",
      }}
    >
      <Column modifiers={[fillMaxWidth(), paddingAll(18)]} verticalArrangement={{ spacedBy: 16 }}>
        <Text style={{ typography: "titleLarge", fontWeight: "700" }}>Profile</Text>
        <Text style={{ typography: "labelLarge" }}>Display Name</Text>
        <TextField
          value={displayNameState}
          singleLine
          onValueChange={onDisplayNameChange}
          modifiers={[fillMaxWidth()]}
        />
        <Text style={{ typography: "labelLarge" }}>Bio</Text>
        <TextField value={bioState} maxLines={4} onValueChange={onBioChange} modifiers={[fillMaxWidth()]} />

        <HorizontalDivider />

        <Text style={{ typography: "titleLarge", fontWeight: "700" }}>Preferences</Text>
        <Text style={{ typography: "labelLarge" }}>Accent Theme</Text>
        <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth()]}>
          {ACCENT_OPTIONS.map((option) => (
            <SegmentedButton
              key={option.value}
              selected={option.value === accentTheme}
              onClick={() => onAccentThemeChange(option.value)}
            >
              <SegmentedButton.Label>
                <Text>{option.label}</Text>
              </SegmentedButton.Label>
            </SegmentedButton>
          ))}
        </SingleChoiceSegmentedButtonRow>
        <Row modifiers={[fillMaxWidth()]} horizontalArrangement={"spaceBetween"} verticalAlignment={"center"}>
          <Text>Email product updates</Text>
          <Switch value={emailUpdatesEnabled} onCheckedChange={onEmailUpdatesEnabledChange} />
        </Row>
        <ElevatedButton onClick={onSubmit} enabled={!isSaving}>
          <Text>{saveLabel}</Text>
        </ElevatedButton>
      </Column>
    </Host>
  );
}
