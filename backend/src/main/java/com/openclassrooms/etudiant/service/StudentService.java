package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.StudentCreateDTO;
import com.openclassrooms.etudiant.dto.StudentResponseDTO;
import com.openclassrooms.etudiant.dto.StudentUpdateDTO;
import com.openclassrooms.etudiant.entities.Student;
import com.openclassrooms.etudiant.mapper.StudentDtoMapper;
import com.openclassrooms.etudiant.repository.StudentRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

import java.util.List;

@Slf4j
@Service
@Transactional
@RequiredArgsConstructor
public class StudentService {
    private final StudentRepository studentRepository;
    private final StudentDtoMapper studentDtoMapper;

    public StudentResponseDTO create(StudentCreateDTO studentCreateDTO) {
        Assert.notNull(studentCreateDTO, "Student must not be null");
        Student student = studentDtoMapper.toEntity(studentCreateDTO);
        Student saved = studentRepository.save(student);
        log.info("Student created with id {}", saved.getId());
        return studentDtoMapper.toResponse(saved);
    }

    public List<StudentResponseDTO> findAll() {
        return studentDtoMapper.toResponseList(studentRepository.findAll());
    }

    public StudentResponseDTO findById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with id " + id));
        return studentDtoMapper.toResponse(student);
    }

    public StudentResponseDTO update(Long id, StudentUpdateDTO studentUpdateDTO) {
        Assert.notNull(studentUpdateDTO, "Student must not be null");
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with id " + id));
        studentDtoMapper.updateEntity(studentUpdateDTO, student);
        Student saved = studentRepository.save(student);
        log.info("Student updated with id {}", saved.getId());
        return studentDtoMapper.toResponse(saved);
    }

    public void delete(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new IllegalArgumentException("Student not found with id " + id);
        }
        studentRepository.deleteById(id);
        log.info("Student deleted with id {}", id);
    }
}
