package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.StudentCreateDTO;
import com.openclassrooms.etudiant.dto.StudentResponseDTO;
import com.openclassrooms.etudiant.dto.StudentUpdateDTO;
import com.openclassrooms.etudiant.entities.Student;
import com.openclassrooms.etudiant.mapper.StudentDtoMapper;
import com.openclassrooms.etudiant.repository.StudentRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.springframework.test.context.junit.jupiter.SpringExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(SpringExtension.class)
public class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private StudentDtoMapper studentDtoMapper;

    @InjectMocks
    private StudentService studentService;

    @Test
    public void create_null_student_throws_IllegalArgumentException() {
        Assertions.assertThrows(IllegalArgumentException.class, () -> studentService.create(null));
    }

    @Test
    public void create_student_successful() {
        StudentCreateDTO createDTO = new StudentCreateDTO();
        createDTO.setFirstName("Alice");
        createDTO.setLastName("Martin");
        createDTO.setEmail("alice@mail.com");

        Student student = new Student();
        student.setFirstName("Alice");
        student.setLastName("Martin");
        student.setEmail("alice@mail.com");

        Student savedStudent = new Student();
        savedStudent.setId(1L);
        savedStudent.setFirstName("Alice");
        savedStudent.setLastName("Martin");
        savedStudent.setEmail("alice@mail.com");

        StudentResponseDTO responseDTO = new StudentResponseDTO();
        responseDTO.setId(1L);
        responseDTO.setFirstName("Alice");
        responseDTO.setLastName("Martin");
        responseDTO.setEmail("alice@mail.com");

        when(studentDtoMapper.toEntity(createDTO)).thenReturn(student);
        when(studentRepository.save(student)).thenReturn(savedStudent);
        when(studentDtoMapper.toResponse(savedStudent)).thenReturn(responseDTO);

        StudentResponseDTO created = studentService.create(createDTO);

        assertThat(created.getId()).isEqualTo(1L);
        assertThat(created.getEmail()).isEqualTo("alice@mail.com");
        verify(studentRepository).save(student);
    }

    @Test
    public void findAll_students_successful() {
        Student student = new Student();
        student.setId(1L);
        student.setFirstName("Alice");
        student.setLastName("Martin");
        student.setEmail("alice@mail.com");

        StudentResponseDTO responseDTO = new StudentResponseDTO();
        responseDTO.setId(1L);

        when(studentRepository.findAll()).thenReturn(List.of(student));
        when(studentDtoMapper.toResponseList(List.of(student))).thenReturn(List.of(responseDTO));

        List<StudentResponseDTO> result = studentService.findAll();

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getId()).isEqualTo(1L);
    }

    @Test
    public void findById_not_found_throws_IllegalArgumentException() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        Assertions.assertThrows(IllegalArgumentException.class, () -> studentService.findById(99L));
    }

    @Test
    public void update_not_found_throws_IllegalArgumentException() {
        StudentUpdateDTO updateDTO = new StudentUpdateDTO();
        updateDTO.setFirstName("Bob");
        updateDTO.setLastName("Durand");
        updateDTO.setEmail("bob@mail.com");

        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        Assertions.assertThrows(IllegalArgumentException.class, () -> studentService.update(99L, updateDTO));
        verify(studentDtoMapper, never()).updateEntity(any(), any());
    }

    @Test
    public void delete_not_found_throws_IllegalArgumentException() {
        when(studentRepository.existsById(99L)).thenReturn(false);

        Assertions.assertThrows(IllegalArgumentException.class, () -> studentService.delete(99L));
        verify(studentRepository, never()).deleteById(any());
    }

    @Test
    public void delete_successful() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.delete(1L);

        verify(studentRepository).deleteById(1L);
    }
}
