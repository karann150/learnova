package com.learnova.backend.service;

import com.learnova.backend.dto.CourseRequest;
import com.learnova.backend.dto.CourseResponse;
import com.learnova.backend.entity.Course;
import com.learnova.backend.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public CourseResponse createCourse(CourseRequest request) {
        Course course = new Course();
        course.setTitle(request.title());
        course.setDescription(request.description());
        course.setCategory(request.category());
        course.setDifficulty(request.difficulty());

        return toResponse(courseRepository.save(course));
    }

    public List<CourseResponse> getAllCourses() {
        return courseRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public CourseResponse getCourseById(Long id) {
        return courseRepository.findById(id)
                .map(this::toResponse)
                .orElse(null);
    }

    public CourseResponse updateCourse(Long id, CourseRequest request) {
        return courseRepository.findById(id).map(course -> {
            course.setTitle(request.title());
            course.setDescription(request.description());
            course.setCategory(request.category());
            course.setDifficulty(request.difficulty());

            return toResponse(courseRepository.save(course));
        }).orElse(null);
    }

    public boolean deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            return false;
        }

        courseRepository.deleteById(id);
        return true;
    }

    private CourseResponse toResponse(Course course) {
        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getCategory(),
                course.getDifficulty(),
                course.getCreatedAt()
        );
    }
}
